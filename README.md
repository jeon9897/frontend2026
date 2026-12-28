# PRD (Product Requirements Document) — React + Express + MySQL 통합 관리 시스템 (`05_front_back`)

## 1. 제품 개요 (Overview)
- **제품명**: React Frontend + Express Backend + MySQL 연동 CRUD & 인증 웹 애플리케이션
- **목적**: 프론트엔드(React)와 백엔드(Node.js/Express) 간의 RESTful API 비동기 통신(`axios`)을 기반으로 MySQL(`green` DB) 데이터를 조회·등록·수정·삭제(CRUD)하고, `Context API`를 통한 실시간 메뉴 카운트 배지 표시, 검색/페이지네이션, 문의하기 및 `bcrypt`/`JWT` 기반 회원 인증 기능을 제공하는 통합 웹 애플리케이션.

---

## 2. 기술 스택 (Tech Stack)
- **Frontend**: React `19.3.1`, React Router `8.5.4`, Axios `1.22.0`, Context API (`AlterContext.js`), CSS (`App.css`)
- **Backend**: Node.js, Express `5.3.0` (Port `9070`), CORS `2.8.6`, MySQL `2.18.1`, `bcrypt` `6.0.0`, `jsonwebtoken` `9.0.3`
- **Database**: MySQL (`green` 데이터베이스)

---

## 3. 사용자 및 주요 목표 (Target Users & Goals)
- **주요 사용자**: 데이터 관리자 및 일반 회원
- **핵심 목표**:
  1. 상단 내비게이션 배지(`AlterContext`)를 통해 각 메뉴별 데이터 건수를 실시간으로 확인
  2. 도메인별(상품·서점·과일) CRUD, 키워드 검색 및 페이지네이션 제공
  3. 고객 문의 등록/목록 조회 및 `bcrypt`·`JWT` 기반 안전한 회원 인증 제공

---

## 4. 핵심 기능 요구사항 (Functional Requirements)

### 4.1. 공통 내비게이션 및 실시간 카운트 (`App.js`, `AlterContext.js`, `Main.js`)
- `AlterProvider`가 앱 초기 마운트 시 백엔드(`/goods`, `/bookstore`, `/fruits`)에서 전체 건수를 조회해 `goodsCount`, `booksCount`, `fruitsCount` 상태를 관리한다.
- `AppContent`는 `AlterContext`를 구독하여 각 메뉴 우측에 빨간색 원형 배지로 건수를 표시한다(0건일 때는 숨김).
- 메인 페이지(`/`)에서 프로젝트 개요 및 연동 구조를 안내한다.

### 4.2. 상품 관리 (`Goods.js`, `GoodsCreate.js`, `GoodsUpdate.js`)
- **목록 조회 (`/goods`, `GET /goods`)**: 전체 상품 목록을 테이블로 출력하고 `setGoodsCount`를 갱신한다.
- **검색 및 페이지네이션**: 상품명(`g_name`) 기준 대소문자 구분 없는 실시간 필터링, `Enter` 키 검색 지원, 페이지당 5개(`itemPerPage = 5`) 페이지네이션을 제공한다.
- **등록 (`/goodscreate`, `POST /goods`)**: 신규 상품 정보를 입력받아 DB에 저장한다.
- **수정 (`/goods/:g_code`, `GET /goods/:g_code`, `PUT /goods/:g_code`)**: 선택한 상품 정보를 불러와 수정한다.
- **삭제 (`DELETE /goods/:g_code`)**: 확인(`window.confirm`) 후 삭제하고 `loadData()`를 재호출하여 목록과 `goodsCount`를 즉시 갱신한다.

### 4.3. 서점 관리 (`BookStore.js`, `BookStoreCreate.js`, `BookStoreUpdate.js`)
- **목록 조회 (`/bookstore`, `GET /bookstore`)**: 서점 코드, 서점명, 지역(1~3), 주문개수, 주문자, 연락처를 출력한다.
- **등록 / 수정 / 삭제**: `POST /bookstore`, `GET /bookstore/:code`, `PUT /bookstore/update/:code`, `DELETE /bookstore/:code`로 CRUD를 수행한다.

### 4.4. 과일 관리 (`Fruits.js`, `FruitsCreate.js`, `FruitsUpdate.js`)
- **목록 조회 / 등록 / 수정 / 삭제**: `GET /fruits`, `POST /fruits`, `GET /fruits/:num`, `PUT /fruits/:num`, `DELETE /fruits/:num`으로 과일 데이터를 관리한다.

### 4.5. 기타 상품 및 문의 (`Noodle.js`, `Question.js`, `QuestionList.js`)
- **라면 페이지 (`/noodle`)**: 라면 관련 UI 컴포넌트를 제공한다.
- **문의하기 (`Question.js`, `QuestionList.js`)**: 사용자 문의 작성 및 문의 목록 조회 기능을 제공한다.

### 4.6. 회원 인증 (`Join.js` / `Login.js`, `Join2.js` / `Login2.js`)
- **회원가입 (`/register`, `/register2`)**: `bcrypt`로 비밀번호를 해싱하여 DB에 저장한다.
- **로그인 (`/login`, `/login2`)**: 아이디/비밀번호 검증 후 `jsonwebtoken`(JWT) 기반 인증 응답을 반환한다.

---

## 5. 비기능 요구사항 (Non-Functional Requirements)
- **CORS 허용**: 프론트엔드(`localhost:3000`)와 백엔드(`localhost:9070`) 간 통신을 위해 Express `cors` 미들웨어를 적용한다.
- **에러 핸들링**: DB 쿼리 오류 시 백엔드는 HTTP `500`을 반환하며, 프론트엔드는 요청 취소(`axios.isCancel`) 및 네트워크 오류를 안전하게 처리한다.
- **데이터 일관성**: 등록·수정·삭제 후 목록 재조회 및 `AlterContext` 상태 갱신으로 UI와 DB 상태를 일치시킨다.
