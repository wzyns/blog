# Outstatic 설정

Outstatic dashboard는 Next.js 앱 안의 `/outstatic` 경로에서 로컬로 실행한다.

## 로컬 실행

1. `.env.example`을 참고해 `.env.local`을 만든다.
2. `OUTSTATIC_API_KEY` 또는 `OST_GITHUB_ID` / `OST_GITHUB_SECRET` 중 하나의 인증 방식을 설정한다.
3. `OST_REPO_OWNER`, `OST_REPO_SLUG`, `OST_REPO_BRANCH`를 설정한다.
4. `pnpm dev`를 실행한다.
5. `http://localhost:3000/outstatic`에 접속한다.

## 콘텐츠 경로

블로그 포스트는 Outstatic 기본 콘텐츠 경로의 `posts` 컬렉션에 저장한다.

Outstatic의 기본 콘텐츠 경로는 다음과 같다.

```env
OST_CONTENT_PATH=outstatic/content
```

따라서 `.env.local`에 `OST_CONTENT_PATH`를 별도로 설정하지 않는다.

Outstatic dashboard에서 컬렉션 이름은 `posts`로 만든다.

이렇게 하면 문서는 다음 경로에 저장된다.

```text
outstatic/content/posts/{slug}.md
```

## Frontmatter

컬렉션의 custom fields는 다음 필드를 기준으로 맞춘다.

- `createdAt`
- `modifiedAt`
- `isDraft`

`title`은 Outstatic의 기본 문서 제목 필드를 사용한다.

현재 custom fields 스키마는 다음 파일에 정의되어 있다.

```text
outstatic/content/posts/schema.json
```

블로그 렌더링 로직은 다음 frontmatter 필드만 사용한다.

```yaml
title: string
createdAt: string
modifiedAt: string
isDraft: boolean
```

Outstatic이 추가하는 기타 메타데이터는 블로그 렌더링에서 사용하지 않는다.
