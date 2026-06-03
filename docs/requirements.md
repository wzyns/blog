# 개인 기술 블로그 요구사항

## 개요

Next.js SSG 기반의 Markdown 파일 기반 개인 기술 블로그를 개발한다.

블로그는 Medium 스타일의 간결한 본문 중심 디자인을 지향하며, 초기 버전은 홈 화면과 포스트 상세 화면만 제공한다.

## 목표

- Markdown 파일을 기반으로 정적 블로그를 생성한다.
- 별도 백엔드 서버 없이 정적 페이지로 동작한다.
- 포스트 작성 및 편집은 Outstatic을 사용한다.
- Outstatic dashboard는 로컬 환경에서만 호스팅한다.
- 초기 기능 범위는 단순하게 유지한다.

## 페이지

### 홈

URL: `/`

홈 화면은 게시된 포스트 목록을 보여준다.

포스트는 `createdAt` 기준 내림차순으로 정렬한다.

포스트 목록에 표시할 정보는 다음과 같다.

- 제목
- 작성일
- 요약문

요약문은 별도 frontmatter 필드가 아니라 포스트 본문 앞부분 일부를 사용한다.

### 포스트 상세

URL: `/posts/{slug}`

포스트 상세 화면은 단일 포스트의 내용을 보여준다.

포스트 상세에 표시할 정보는 다음과 같다.

- 제목
- 작성일
- 본문

## 콘텐츠

### 파일 형식

- Markdown 파일만 지원한다.
- MDX는 초기 버전에서 지원하지 않는다.

### 파일 위치

포스트 파일은 Outstatic 기본 콘텐츠 경로의 `posts` 컬렉션에 저장한다.

파일 구조 예시는 다음과 같다.

```text
outstatic/
  content/
    posts/
      hello-world.md
```

### Slug

포스트 slug는 확장자를 제외한 파일명을 사용한다.

예시는 다음과 같다.

```text
outstatic/content/posts/hello-world.md -> hello-world
```

### 이미지

이미지 파일 저장 위치와 Markdown 내 이미지 경로는 Outstatic 요구사항에 맞춘다.

### Frontmatter

포스트 frontmatter는 다음 필드만 사용한다.

```yaml
title: string
createdAt: string
modifiedAt: string
isDraft: boolean
```

필드 설명은 다음과 같다.

- `title`: 포스트 제목
- `createdAt`: 포스트 작성일
- `modifiedAt`: 포스트 수정일
- `isDraft`: 초안 여부

### 초안 처리

`isDraft: true`인 포스트는 빌드 레벨에서 완전히 제외한다.

초안 포스트는 프로덕션 정적 페이지 생성 대상에 포함되지 않아야 하며, 포스트 목록과 상세 페이지 모두에서 접근할 수 없어야 한다.

## 날짜 표시

날짜는 미국 표준 형식으로 표시한다.

표시 예시는 다음과 같다.

```text
June 3, 2026
```

## 디자인 방향

초기 디자인은 Medium 스타일을 참고하되, 구체적인 디자인은 실제 구현 결과물을 기준으로 리뷰하고 조정한다.

기본 방향은 다음과 같다.

- 본문 중심의 간결한 레이아웃
- 넓은 여백
- 단순한 포스트 목록
- 과한 장식 없는 읽기 중심 UI

### 타이포그래피

기본 폰트는 `Pretendard`를 우선 사용한다.

한국어와 영문이 섞인 기술 블로그에서 가독성이 좋고 웹 사용 사례가 많기 때문에 초기 구현의 기본 폰트로 적합하다.

권장 폰트 스택은 다음과 같다.

```css
font-family:
  "Pretendard",
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  "Noto Sans KR",
  "Apple SD Gothic Neo",
  sans-serif;
```

코드 블록과 인라인 코드는 다음 폰트 스택을 사용한다.

```css
font-family: Menlo, Monaco, Consolas, "Liberation Mono", monospace;
```

### 모바일 레이아웃

모바일에서도 웹과 동일한 정보 구조를 유지한다.

화면 크기에 따라 본문 폭, 여백, 폰트 크기만 자연스럽게 조정한다.

## 제외 범위

초기 버전에서는 다음 기능을 구현하지 않는다.

- 태그
- 태그별 필터링
- MDX
- 별도 백엔드 서버
- 별도 요약문 frontmatter
