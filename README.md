# PF-memo (메모 애플리케이션)

간단한 메모를 작성하고 관리할 수 있는 웹 애플리케이션입니다

## 기능

- 메모 작성: 제목과 내용을 입력하여 새로운 메모를 작성할 수 있습니다
- 메모 조회: 작성된 모든 메모를 목록으로 확인할 수 있습니다
- 메모 수정: 기존 메모의 제목과 내용을 수정할 수 있습니다
- 메모 삭제: 더 이상 필요하지 않은 메모를 삭제할 수 있습니다
- 데이터 저장: SQLite 데이터베이스를 사용하여 메모 데이터를 영구적으로 저장합니다

## 기술 스택

- **프론트엔드**: HTML, CSS, JavaScript (바닐라)
- **백엔드**: Node.js, Express.js
- **데이터베이스**: SQLite

## 설치 및 실행 방법

### 필요 조건

- Node.js (최신 버전 권장)
- npm (Node.js와 함께 설치됨)

### 설치

1. 저장소를 클론합니다
   ```bash
   git clone https://github.com/goqkTk/PF-memo.git
   cd PF-memo
   ```

2. 필요한 패키지를 설치합니다
   ```bash
   npm install
   ```

### 실행

1. 서버를 시작합니다
   ```bash
   npm start
   ```
   또는 개발 모드로 실행 (nodemon 사용):
   ```bash
   nodemon server.js
   ```

2. 웹 브라우저에서 다음 주소로 접속합니다
   ```
   http://localhost:3000
   ```

## API 엔드포인트

| 메소드 | 엔드포인트      | 설명                |
|--------|----------------|--------------------|
| GET    | /api/memos     | 모든 메모 조회       |
| GET    | /api/memos/:id | 특정 메모 조회       |
| POST   | /api/memos     | 새 메모 추가        |
| PUT    | /api/memos/:id | 특정 메모 수정       |
| DELETE | /api/memos/:id | 특정 메모 삭제       |

## 프로젝트 구조

```
├── public/              # 정적 파일
│   ├── css/            # CSS 파일
│   │   └── main.css    # 메인 스타일시트
│   ├── js/             # JavaScript 파일
│   │   └── main.js     # 메인 스크립트
│   └── main.html       # 메인 HTML 페이지
├── server.js           # Express 서버 및 API
├── memo.db             # SQLite 데이터베이스 파일
├── package.json        # 프로젝트 메타데이터 및 의존성
└── README.md           # 프로젝트 문서
```

## 라이센스

ISC 라이센스에 따라 배포됩니다