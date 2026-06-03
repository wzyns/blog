import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIRECTORY = path.join(
  process.cwd(),
  "outstatic",
  "content",
  "posts",
);
const MARKDOWN_EXTENSION = ".md";
const EXCERPT_MAX_LENGTH = 180;

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export type Post = {
  slug: string;
  title: string;
  createdAt: string;
  modifiedAt: string;
  isDraft: boolean;
  content: string;
  excerpt: string;
};

type FrontmatterKey = "title" | "createdAt" | "modifiedAt" | "isDraft";

export function getPublishedPosts(): Post[] {
  return getAllPosts()
    .filter((post) => !post.isDraft)
    .sort((a, b) => getDateTime(b.createdAt) - getDateTime(a.createdAt));
}

export function getPublishedPostSlugs(): string[] {
  return getPublishedPosts().map((post) => post.slug);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}

export function formatPostDate(value: string): string {
  return dateFormatter.format(new Date(value));
}

function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }

  return fs
    .readdirSync(POSTS_DIRECTORY, { withFileTypes: true })
    .filter(
      (entry) => entry.isFile() && entry.name.endsWith(MARKDOWN_EXTENSION),
    )
    .map((entry) => readPost(entry.name));
}

function readPost(fileName: string): Post {
  const slug = fileName.slice(0, -MARKDOWN_EXTENSION.length);
  const filePath = path.join(POSTS_DIRECTORY, fileName);
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);

  return {
    slug,
    title: readStringField(data, "title", slug),
    createdAt: readDateField(data, "createdAt", slug),
    modifiedAt: readDateField(data, "modifiedAt", slug),
    isDraft: readBooleanField(data, "isDraft", slug),
    content,
    excerpt: createExcerpt(content),
  };
}

function readStringField(
  data: Record<string, unknown>,
  key: FrontmatterKey,
  slug: string,
): string {
  const value = data[key];

  if (typeof value === "string" && value.trim().length > 0) {
    return value;
  }

  throw new Error(`Invalid or missing "${key}" frontmatter in "${slug}".`);
}

function readDateField(
  data: Record<string, unknown>,
  key: FrontmatterKey,
  slug: string,
): string {
  const value = data[key];
  const dateValue = value instanceof Date ? value.toISOString() : value;

  if (typeof dateValue === "string" && Number.isFinite(Date.parse(dateValue))) {
    return dateValue;
  }

  throw new Error(`Invalid or missing "${key}" frontmatter in "${slug}".`);
}

function readBooleanField(
  data: Record<string, unknown>,
  key: FrontmatterKey,
  slug: string,
): boolean {
  const value = data[key];

  if (typeof value === "boolean") {
    return value;
  }

  throw new Error(`Invalid or missing "${key}" frontmatter in "${slug}".`);
}

function getDateTime(value: string): number {
  return new Date(value).getTime();
}

function createExcerpt(markdown: string): string {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/[#>*_~`|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (plainText.length <= EXCERPT_MAX_LENGTH) {
    return plainText;
  }

  return `${plainText.slice(0, EXCERPT_MAX_LENGTH).trimEnd()}...`;
}
