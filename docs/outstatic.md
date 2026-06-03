# Outstatic 설정

Outstatic dashboard는 Next.js 앱 안의 `/outstatic` 경로에서 로컬로 실행한다.

## 로컬 실행

1. `.env.example`을 참고해 `.env.local`을 만든다.
2. `OUTSTATIC_API_KEY` 또는 `OST_GITHUB_ID` / `OST_GITHUB_SECRET` 중 하나의 인증 방식을 설정한다.
3. `OST_REPO_OWNER`, `OST_REPO_SLUG`, `OST_REPO_BRANCH`를 설정한다.
4. `pnpm dev`를 실행한다.
5. `http://localhost:3000/outstatic`에 접속한다.

## 콘텐츠 경로

블로그 요구사항은 포스트 파일을 `contents/*.md`에 저장하는 것이다.

Outstatic은 컬렉션 폴더를 사용하므로, 이 구조를 유지하려면 다음 설정을 사용한다.

```env
OST_CONTENT_PATH=.
```

그리고 Outstatic dashboard에서 컬렉션 이름을 `contents`로 만든다.

이렇게 하면 문서는 다음 경로에 저장된다.

```text
contents/{slug}.md
```

## Frontmatter

컬렉션의 custom fields는 다음 필드를 기준으로 맞춘다.

- `createdAt`
- `modifiedAt`
- `isDraft`

`title`은 Outstatic의 기본 문서 제목 필드를 사용한다.

블로그 렌더링 로직은 다음 frontmatter 필드만 사용한다.

```yaml
title: string
createdAt: string
modifiedAt: string
isDraft: boolean
```

Outstatic이 추가하는 기타 메타데이터는 블로그 렌더링에서 사용하지 않는다.
