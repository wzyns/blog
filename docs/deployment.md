# 배포

블로그는 GitHub Actions를 통해 GitHub Pages에 정적 사이트로 배포한다.

## 배포 방식

- GitHub Actions workflow: `.github/workflows/deploy.yml`
- 배포 대상: GitHub Pages
- 배포 브랜치: `main`
- 빌드 출력: `out/`

## 정적 export

GitHub Pages 배포 시에는 `NEXT_OUTPUT=export` 환경변수로 Next.js 정적 export를 활성화한다.

Outstatic dashboard와 API route는 로컬 전용이므로 배포 workflow에서만 제거한 뒤 빌드한다.

로컬 개발에서는 기존대로 다음 경로를 사용할 수 있다.

```text
http://localhost:3000/outstatic
```

## Base Path

GitHub Pages project site는 일반적으로 `/{repository-name}` base path가 필요하다.

workflow는 기본적으로 다음 규칙을 사용한다.

- 저장소 이름이 `{owner}.github.io`이면 base path 없음
- 그 외 저장소이면 `/{repository-name}`

다른 값을 사용하려면 GitHub repository variable로 `PAGES_BASE_PATH`를 설정한다.

예시는 다음과 같다.

```text
PAGES_BASE_PATH=/blog
```

커스텀 도메인으로 루트에 배포하는 경우 빈 값으로 둔다.

GitHub Actions에서 루트 base path를 강제로 사용하려면 repository variable을 다음 값으로 설정한다.

```text
PAGES_BASE_PATH=/
```

## GitHub 설정

GitHub 저장소의 Pages 설정에서 Source를 `GitHub Actions`로 설정한다.

설정 위치는 다음과 같다.

```text
Settings > Pages > Build and deployment > Source > GitHub Actions
```
