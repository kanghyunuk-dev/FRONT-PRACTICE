# 게시판 웹사이트

이 프로젝트는 HTML, CSS, JavaScript를 사용하여 만든 간단한 게시판 웹사이트입니다. 프론트엔드 학습을 위한 예제입니다.

## 구조

- `public/index.html`: 메인 HTML 파일
- `public/login.html`: 로그인 페이지
- `public/signup.html`: 회원가입 페이지
- `public/users.html`: 회원 목록 페이지
- `public/css/styles.css`: 스타일시트
- `public/js/main.js`: 메인 초기화 파일
- `public/js/utils/api.js`: API 호출 유틸리티
- `public/js/components/posts.js`: 게시물 표시 컴포넌트
- `public/js/components/pagination.js`: 페이징 컴포넌트
- `public/js/signup.js`: 회원가입 제출 로직
- `public/js/login.js`: 로그인 제출 로직
- `public/js/users.js`: 회원 목록 조회 로직
- `server/server.js`: 백엔드 API 서버

## 기능

- `public/` 폴더에 정적 페이지를 분리해서 관리
- 헤더: 사이트 제목, 네비게이션 메뉴, 로그인/회원가입 버튼 분리
- 로그인 버튼: 로그인 페이지로 이동
- 회원가입 버튼: 회원가입 페이지로 이동
- 회원가입: HTML `form`에 `action`/`method`를 추가하고 JS로 API 요청을 보냄
- 로그인: HTML `form`에 `action`/`method`를 추가하고 JS로 API 요청을 보냄
- 드랍다운 메뉴: 메뉴 항목들
- 배너: Swiper 라이브러리를 사용한 슬라이드
- 게시판 섹션: API에서 가져온 게시물 표시 + 페이징
- 푸터: 저작권 정보

## 실행 방법

1. 백엔드 서버 실행:
   ```
   npm start
   ```
   서버가 http://localhost:3000에서 실행됩니다.

2. 브라우저에서 `http://localhost:3000`을 열면 `public/index.html`을 통해 사이트가 표시됩니다.

3. 서버가 켜진 상태에서 회원가입과 로그인, 회원목록을 확인할 수 있습니다.

## API 엔드포인트

- `GET /api/posts?page=1&limit=5`: 게시물 목록 (페이징)
- `GET /api/posts/:id`: 단일 게시물
- `POST /api/signup`: 회원가입 요청
- `POST /api/login`: 로그인 요청
- `GET /api/users`: 저장된 회원 목록 조회 (비밀번호 제외)

## 사용된 라이브러리

- [Swiper](https://swiperjs.com/): 슬라이드 기능
- [Express](https://expressjs.com/): 백엔드 서버