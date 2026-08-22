---
title: 안녕하세요, 세계
createdAt: 2026-06-03
modifiedAt: 2026-06-03
isDraft: false
---

이 블로그의 첫 번째 포스트입니다.

글쓰기 경험을 단순하게 유지하는 것이 목표입니다. Markdown으로 작성하고, 커밋하면 Next.js가 정적 페이지를 생성합니다.

## Markdown을 사용하는 이유

Markdown은 편집 작업을 콘텐츠에 가깝게 유지해 줍니다. 텍스트 편집기에서 읽기 쉽고 Git 히스토리와도 잘 어울립니다.

```ts
type Post = {
  title: string;
  createdAt: string;
  modifiedAt: string;
  isDraft: boolean;
};
```

초기 블로그에서는 핵심 읽기 경험을 간결하게 유지하기 위해 태그, MDX, 추가 메타데이터를 의도적으로 사용하지 않습니다.
