# HMK 홀딩스그룹 — 지분투자 설명 홈페이지

최신 지분투자 설명서(2026)를 바탕으로 만든 정적 웹사이트입니다.
빌드 도구 없이 순수 HTML / CSS / JS로만 구성되어 있어, 폴더를 그대로 올리면 바로 동작합니다.
사이트 주소는 `hmkinvestment.pages.dev` 기준으로 작성되어 있습니다.

## 페이지 구성 (7페이지 + 404)

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 — 제안 요약(40억/12%), 세 사업축, 한 장 요약, Executive Summary, 보유물건 티저, 주요 수치 |
| `company.html` | 회사소개 · 핵심인력 — 회장 인사말 전문(사진), 5개 사업본부 조직도, 인력 프로필 |
| `realestate.html` | 부동산 — 보유물건 3건 상세(분양가·감정가·매입가·평당가·입지 강점), 시장 진단, AI 소싱 구조 |
| `storage.html` | 공유창고 — 건축법 개정, 국내외 시장 비교, 유닛 모듈화, 경쟁사 비교, AIoT 운영, 매장 경제성 |
| `sto.html` | 토큰증권 — 법제화 일정, 시장 성장성(119조→367조), 자산가치 산정 사례, 하나증권 협업, 발행 로드맵 |
| `financials.html` | 수익·재무 — 매장 경제성, 5개년 통합 손익계산서, 3단계 증자 설계, 지분 구조, 배당 시뮬레이션 |
| `investment.html` | 투자 제안 — 40억/12% 조건, 참여 방식 4가지 제안, 소액 Vehicle 구조, 6단계 진행 절차 |
| `contact.html` | 문의 · 미팅 요청 — 문의 폼, FAQ 9개 |
| `404.html` | 잘못된 주소 안내 |

이미지(`assets/img/`)의 회장님 사진, 인물 사진, 물건·매장 사진, 로고는 모두 설명서 원본에서 추출한 것입니다.

## GitHub에 올리기

1. GitHub에서 새 저장소를 만듭니다. **투자자 대상 대외비 자료이므로 Private 저장소를 권장합니다.**
2. 이 폴더의 내용 전체를 저장소 루트에 업로드합니다.
   - 웹에서 올리는 경우: 저장소 페이지 → `Add file` → `Upload files` → 폴더 안의 파일·폴더를 모두 끌어다 놓기 → `Commit changes`
   - 명령어로 올리는 경우:
     ```bash
     git init
     git add .
     git commit -m "HMK 지분투자 설명 사이트"
     git branch -M main
     git remote add origin https://github.com/<계정명>/<저장소명>.git
     git push -u origin main
     ```

## Cloudflare Pages로 배포하기

1. [Cloudflare 대시보드](https://dash.cloudflare.com) → `Workers & Pages` → `Create` → `Pages` → `Connect to Git`
2. 위에서 만든 GitHub 저장소를 선택합니다.
3. 빌드 설정은 아래처럼 **모두 비워 두거나 기본값**으로 둡니다.
   - Framework preset: `None`
   - Build command: (비움)
   - Build output directory: `/`
4. `Save and Deploy`를 누르면 `https://<프로젝트명>.pages.dev` 주소가 만들어집니다.
   설명서에 적힌 `hmkinvestment.pages.dev`로 맞추려면 프로젝트명을 `hmkinvestment`로 지정하면 됩니다.
5. 회사 도메인을 연결하려면 프로젝트의 `Custom domains`에서 추가하면 됩니다.

### 열람 제한 (권장)

투자자에게만 보여 주는 자료라면 Cloudflare **Zero Trust → Access**로 접근 제한을 걸 수 있습니다.
`pages.dev` 주소(또는 커스텀 도메인)에 Access 애플리케이션을 만들고,
이메일 OTP 방식으로 허용할 투자자 이메일만 등록하면 그 외에는 열람이 차단됩니다. 무료 플랜으로도 가능합니다.

또한 모든 페이지에 `noindex` 메타태그가 들어 있어 검색엔진 노출은 기본적으로 차단되어 있습니다.

## 문의 폼 동작 방식

- 기본 상태에서는 서버 없이 동작합니다. `문의 보내기`를 누르면 방문자의 메일 프로그램이 열리고,
  작성 내용이 담긴 메일이 `contact@hmkholdings.com` 앞으로 만들어집니다.
- 화면에서 바로 접수되게 하려면 [Formspree](https://formspree.io) 등에서 폼 주소를 발급받아
  `assets/js/contact.js` 상단의 `FORM_ENDPOINT` 값에 붙여넣기만 하면 됩니다.

## 자주 하는 수정

- **연락처 변경**: 전체 파일에서 `contact@hmkholdings.com`을 찾아 바꾸기 하면 됩니다.
- **색상 변경**: `assets/css/style.css` 맨 위 `:root`의 `--orange`(#E76D27) 값을 바꾸면 사이트 전체에 적용됩니다.
- **수치 변경**: 각 페이지의 숫자는 화면 표시 텍스트와 `data-count` 속성(카운트업 애니메이션용)에 함께 들어 있는 곳이 있으니 두 군데를 같이 바꿔 주세요.
- **로고 교체**: `assets/img/logo-color.png`(밝은 배경용), `logo-white.png`(어두운 배경용)를 같은 파일명으로 덮어쓰면 됩니다.

## 폴더 구조

```
site/
├── index.html · company.html · realestate.html · storage.html
├── sto.html · financials.html · investment.html · contact.html · 404.html
├── assets/
│   ├── css/style.css        # 전체 스타일 (브랜드 컬러 #E76D27)
│   ├── js/site.js           # 메뉴 · 스크롤 등장 · 차트 애니메이션
│   ├── js/contact.js        # 문의 폼 (FORM_ENDPOINT 설정)
│   └── img/                 # 로고 · 회장님 사진 · 인물 · 물건 · 매장 이미지
├── _headers                 # Cloudflare Pages 보안 헤더
├── robots.txt               # 검색엔진 수집 차단
└── README.md
```
