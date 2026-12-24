# 가로세로 (garosero-page)

옆으로 넘기는 카드와 아래로 내리는 이야기를 한 페이지에 담은 소개 페이지 템플릿입니다.
설치나 빌드 없이 HTML, CSS, JavaScript 파일만으로 동작합니다.

*A no-build landing page template: swipe cards sideways for an overview, scroll down for the details.*

## 기능

- 가로 카드 넘기기, 세로 단계별 보기
- 단계마다 영상 넣기
- 휴대폰 화면, 다크 모드, 동작 줄이기 설정 지원

## 쓰는 법

1. 이 저장소를 내려받거나 Fork합니다.
2. `content.js`에서 글과 색을 바꿉니다.
3. `index.html`을 브라우저로 엽니다.

## 영상 넣기

영상 파일을 저장소에 올리고 `content.js`에 경로를 적습니다.

```js
video: 'media/my-video.mp4'
```

영상은 소리 없이 반복 재생됩니다. 공개할 권리가 있는 영상만 올려 주세요.

## GitHub Pages로 공개하기

저장소의 **Settings → Pages**에서 Branch를 `main`, 폴더를 `/ (root)`로 고르고 저장합니다.

## 상태

첫 버전입니다. 의견과 수정 제안은 Issues와 Pull requests로 보내 주세요.
이 템플릿은 Claude의 도움을 받아 만들었습니다.

## 라이선스

[MIT](LICENSE)
