# HMK홀딩스 지분투자 IR 홈페이지

HMK홀딩스 지분투자 제안(IR Proposal)을 웹으로 옮긴 정적 사이트입니다.
빌드 도구 없이 HTML · CSS · JavaScript 파일만으로 동작하므로, GitHub에 올린 뒤
Cloudflare Pages에 연결하면 바로 배포됩니다.

---

## 1. 파일 구성

```
├── index.html          홈 — 제안 요약, 사업 뼈대, 주요 수치
├── business.html       사업 모델 — 자산 순환 구조, 매장 경제성, 앵커 자산, 제도 근거
├── investment.html     투자 제안 — 딜 구성, SPC 참여, 모집자 보상안, 진행 절차
├── returns.html        수익 구조 — 배당 추산, 증자 설계, 증자 후 지분 구조
├── sto.html            STO 로드맵 — 연도별 발행 계획, 타임라인, 법적 요건
├── contact.html        문의 · 미팅 요청 — 신청 양식, 담당자 안내, FAQ, 법적 고지
├── 404.html            없는 주소로 들어왔을 때 보이는 페이지
├── assets/
│   ├── css/style.css   전체 스타일
│   ├── js/site.js      메뉴, 스크롤 등장 효과, 숫자 카운트, 그래프, FAQ
│   ├── js/contact.js   문의 양식 처리
│   └── img/            로고, 파비콘
├── _headers            Cloudflare Pages 보안·캐시 헤더
├── robots.txt          검색엔진 수집 차단 (대외비 자료)
└── .gitignore
```

---

## 2. GitHub에 올리기

터미널에서 이 폴더로 이동한 뒤 아래 순서대로 실행합니다.

```bash
git init
git add .
git commit -m "HMK홀딩스 지분투자 IR 홈페이지"
git branch -M main
git remote add origin https://github.com/{계정명}/{저장소명}.git
git push -u origin main
```

GitHub 웹에서 새 저장소를 만들 때는 **Private(비공개)** 를 권장합니다. 대외비 자료입니다.

---

## 3. Cloudflare Pages에 연결하기

1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 위에서 만든 GitHub 저장소를 선택
3. 빌드 설정을 아래처럼 넣습니다.

| 항목 | 값 |
|---|---|
| Framework preset | **None** |
| Build command | **비워 둠** |
| Build output directory | **/** |
| Root directory | **비워 둠** |

4. **Save and Deploy** 를 누르면 1~2분 안에 `{프로젝트명}.pages.dev` 주소로 열립니다.
5. 이후 GitHub에 push할 때마다 자동으로 다시 배포됩니다.

### 도메인 연결
Pages 프로젝트 → **Custom domains** → **Set up a domain** 에서 원하는 주소를 연결합니다.

### 비밀번호로 접근 제한하기 (권장)
대외비 자료라면 Cloudflare **Zero Trust → Access → Applications** 에서 해당 도메인을 등록하고
허용할 이메일 주소만 지정하면, 지정된 사람만 열람할 수 있습니다.

---

## 4. 문의 양식 동작 방식

기본 설정에서는 방문자가 **문의 보내기**를 누르면 메일 프로그램이 열리면서
작성한 내용이 그대로 담긴 메일이 `csj@hmkholdings.com` 앞으로 만들어집니다.
서버가 필요 없어 Cloudflare Pages에서 바로 동작합니다.

### 메일 프로그램 없이 바로 접수받고 싶다면

`assets/js/contact.js` 파일 맨 위의 설정만 바꾸면 됩니다.

```javascript
var CONFIG = {
  FORM_ENDPOINT: '',                        // ← 여기에 폼 주소를 넣습니다
  CONTACT_EMAIL: 'csj@hmkholdings.com'
};
```

무료로 쓸 수 있는 서비스 두 가지입니다.

**Formspree** — https://formspree.io
1. 가입 후 New Form 생성, 받을 메일 주소로 `csj@hmkholdings.com` 입력
2. 발급된 주소(`https://formspree.io/f/xxxxxxxx`)를 `FORM_ENDPOINT` 에 붙여넣기

**Web3Forms** — https://web3forms.com
1. 메일 주소만 입력하면 Access Key 발급
2. `FORM_ENDPOINT` 에 `https://api.web3forms.com/submit` 을 넣고,
   `contact.js` 의 `body: JSON.stringify({ ... })` 안에 `access_key: '발급받은키'` 를 추가

설정을 마치면 방문자 화면에서 바로 접수 완료 메시지가 뜨고, 메일로 내용이 전달됩니다.

---

## 5. 내용 수정할 때

- **연락처 바꾸기** — 각 HTML 파일에서 `csj@hmkholdings.com` 과 `최시준 상무` 를 찾아 바꿉니다.
- **색상 바꾸기** — `assets/css/style.css` 맨 위 `:root` 의 `--orange`, `--ink` 값을 수정합니다.
- **로고 교체** — `assets/img/logo-color.png` 파일을 같은 이름으로 덮어씁니다.
- **숫자 수정** — 각 페이지의 `data-count` 값과 화면에 보이는 글자를 함께 바꿔야 합니다.
  (예: `<b data-count="719" data-suffix="억">719억</b>`)

---

## 6. 로컬에서 미리 보기

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000` 으로 접속하면 확인할 수 있습니다.

---

## 참고

본 사이트에 기재된 수익률·배당률·재무 추정치는 사업계획 기준 예시이며 실제 결과를 보장하지 않습니다.
자세한 내용은 각 페이지 하단의 법적 고지를 확인해 주세요.
