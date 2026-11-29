# DisolveWorks 웹 업로드 기능 설정

## 1) GitHub에 이 폴더 전체 업로드
기존 저장소의 루트에 이 ZIP의 내용물을 그대로 넣고 Commit / Push 하세요.
`package.json`, `netlify.toml`, `netlify/functions/`, `admin/` 폴더가 반드시 함께 올라가야 합니다.

## 2) Netlify 관리자 비밀번호 환경변수 설정
Netlify 프로젝트에서:
Project configuration → Environment variables → Add a variable

- Key: `DISOLVE_ADMIN_PASSWORD`
- Value: 원하는 관리자 비밀번호

저장 후 새 Deploy를 실행하세요.

## 3) 관리자 페이지 접속
`https://내주소.netlify.app/admin/`

로그인 후:
- 프로젝트: 피라밋
- 부: 1~12부
- 씬
- 화면 이름
- 파일

을 선택해 업로드하면 됩니다.

## 4) 저장 위치
웹에서 업로드한 파일은 GitHub가 아니라 Netlify Blobs의
`disolveworks-uploads` store에 저장됩니다.
새로 배포해도 유지됩니다.

## 5) 현재 업로드 제한
Netlify Functions의 buffered payload 제한 때문에 이 버전은 안전하게 파일당 4MB로 제한했습니다.
HTML, PNG/JPG/WEBP/GIF, PDF, PPTX, XLSX, DOCX, TXT, ZIP을 받을 수 있습니다.
HTML/이미지/PDF는 브라우저에서 바로 열리고, Office/ZIP 파일은 다운로드됩니다.

## 6) 기존 정적 파일
현재 있던:
- 피라밋 → 1부 → 46씬 → 진술서
- 피라밋 → 4부 → 23씬 → 고객상담 CRM
은 그대로 유지됩니다.

웹에서 새로 올린 파일은 해당 `N부` 페이지의 "웹에서 업로드한 페이지" 영역에 자동 표시됩니다.


## UI v2
- 피라밋 1~12부 카드에서 업로드 개수 대신 실제 `씬 번호 · 제목`을 최대 3개 미리 보여줍니다.
- 각 부 페이지는 기존/웹 업로드를 분리하지 않고 하나의 씬 목록으로 표시합니다.
- 화면 제목이 크게 표시되고 씬 번호는 배지로 보입니다.


## Admin v3 추가 기능
1. 파일 교체: 기존 항목을 유지한 채 실제 파일만 새 버전으로 교체
2. 제목/씬/부 수정: 관리자 화면에서 바로 변경
3. 공개/숨김: 일반 사이트 노출 여부 토글
4. 관리자 검색: 씬/제목/파일명/부 검색
5. 상단 고정(PIN): 중요한 자료를 목록 상단으로
6. 휴지통: 삭제 → 복구 가능, 휴지통에서 완전 삭제 가능

## 일반 사이트 검색
- 메인 DisolveWorks 화면에 전체 검색창 추가
- `/search/` 페이지에서 씬/제목/파일명/부 검색 가능
- 피라밋 프로젝트 화면에도 검색창 추가
- 각 부 페이지에도 해당 부 내부 필터 추가


## 사이트 입장 비밀번호 (멤버 / 손님)
사이트 전체를 비밀번호를 아는 사람만 볼 수 있게 잠급니다. 저장소가 공개라서 비밀번호는 코드가 아니라 Netlify 환경변수에 둡니다.

Netlify → Project configuration → Environment variables
- `DISOLVE_SITE_PASSWORD` = 멤버 비밀번호
- `DISOLVE_GUEST_PASSWORD` = 손님 비밀번호

저장 후 새 Deploy. (두 변수를 모두 지우면 잠금이 꺼지고 사이트가 다시 공개됩니다.)

| | "비밀번호 기억하기" 끔 | "비밀번호 기억하기" 켬 |
|---|---|---|
| 멤버 | 브라우저를 닫으면 다시 입력 | 계속 기억 (1년) |
| 손님 | 브라우저를 닫으면 다시 입력 | 하루만 기억 |

- 손님 비밀번호를 바꾸면 그 비밀번호로 들어와 있던 사람은 모두 즉시 다시 입력해야 합니다. (멤버도 마찬가지)
- `/admin/` 은 관리자 로그인으로 따로 들어가며, 관리자 로그인 시 멤버 입장도 함께 됩니다(브라우저를 닫을 때까지).
- 같은 IP에서 15분 안에 10번 틀리면 잠시 잠깁니다.
- 로그아웃(입장 해제): `https://내주소/__gate?logout=1`
- 관리자 비밀번호는 `DISOLVE_ADMIN_PASSWORD` 값을 바꾸고 다시 배포하면 됩니다.

## 프리비즈 전용 비밀번호
다른 사람에게 프리비즈만 보여 줄 때 쓰는 세 번째 비밀번호입니다. 서버(Edge Function)에서 확인하므로 주소를 직접 입력해도 다른 페이지·파일은 열리지 않습니다.

Netlify → Project configuration → Environment variables
- `DISOLVE_PREVIZ_PASSWORD` = 프리비즈 전용 비밀번호

저장 후 새 Deploy.

- 이 비밀번호로 들어오면 `/previz/` 아래만 볼 수 있습니다.
- 다른 페이지 주소로 들어가면 `/previz/` 로 돌아가고, 다른 파일(이미지·APK 등)은 403으로 막힙니다.
- 프리비즈 목록의 "← 피라밋" 링크는 이 사람들에게는 보이지 않습니다.
- "비밀번호 기억하기"를 켜면 7일 동안 기억합니다.
- 비밀번호를 바꾸면 기존에 프리비즈 비밀번호로 들어온 사람은 모두 다시 입력해야 합니다.
- 공유 주소 예: `https://disolveworks.netlify.app/previz/`
