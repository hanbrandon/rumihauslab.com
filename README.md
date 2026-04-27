# RumiHaus Lab Platform

This repository contains the source code for the RumiHaus Lab platform, a premium shoe cleaning and care service management system.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Configure environment variables in `.env` (see `.env.example`)
3. Run the app:
   `npm run dev`

## Appwrite 설정 방법 (Admin 시스템용)

RumiHaus Lab의 어드민 대시보드와 데이터 관리를 위해 Appwrite 설정이 필요합니다.

### 1. Appwrite 프로젝트 생성

1. [Appwrite Cloud](https://cloud.appwrite.io/)에 접속하여 로그인합니다.
2. 새 프로젝트를 생성합니다 (예: `rumihaus-lab`).
3. 프로젝트 ID는 `.env`의 `NEXT_PUBLIC_APPWRITE_PROJECT_ID`에 넣습니다.

### 2. 플랫폼 추가 (Web SDK)

1. 프로젝트 메인에서 `Add Platform` -> `Web App`을 선택합니다.
2. Name을 입력하고, **Hostname**에 `localhost`를 추가합니다 (배포 시에는 실제 도메인 추가).

### 3. 관리자 계정 및 이메일 설정 (Brevo & Local Identity)

#### [Brevo SMTP 연동]

1. [Brevo(Sendinblue)](https://www.brevo.com/)에 가입하고 로그급받습니다.
2. `Settings` -> `SMTP & API` -> `SMTP` 탭에서 호스트, 포트, 사용자 이름, 패스워드를 확인합니다.
3. Appwrite 콘솔의 `Settings` -> `Custom SMTP`를 활성화하고 Brevo의 정보를 입력합니다.
   - **Sender Email**: Brevo에서 인증된 발신자 메일
   - **Host**: `smtp-relay.brevo.com`
   - **Port**: `587`
4. 이제 회원가입 및 비밀번호 찾기 시 이메일 발송 기능이 활성화됩니다.

#### [계정 관리]

1. 유저는 `/signup` 페이지를 통해 직접 가입하거나, `Auth` -> `Users` 탭에서 관리자가 수동 생성할 수 있습니다.
2. `/forgot-password`를 통해 이메일 인증 기반의 비밀번호 복구가 가능합니다.

### 4. 데이터베이스 및 컬렉션 생성

1. `Databases`에서 새로운 DB를 생성합니다 (`Database ID` 기록).
2. 생성한 DB 안에 `Stations`라는 컬렉션을 생성합니다 (`Collection ID` 기록).
3. **Attributes(속성)** 탭에서 다음 항목들을 추가합니다:
   - `name`: String (Size: 255, Required)
   - `phone`: String (Size: 50, Required)
   - `address`: String (Size: 500, Required)
   - `location`: String (Size: 100, Required)
   - `services`: String (Array: Yes, Required)
   - `imageUrl`: String (Size: 1000, Required: No)
4. **Settings** 탭 -> **Permissions**에서 `All Users` 또는 특정 역할에게 `Read` 권한을, `Admin` 역할을 가진 유저나 본인 계정에게 `CRUD` 권한을 부여합니다.

### 5. 스토리지(Storage) 설정

1. `Storage`에서 새로운 Bucket을 생성합니다 (`Bucket ID` 기록).
2. **Permissions**에서 파일 업로드/읽기 권한을 설정합니다.

### 6. 환경 변수 설정

`.env.example` 파일을 참고하여 `.env` 파일을 생성하고 위에서 기록한 ID들을 입력하세요.
