<div align="center">

<img src="public/bripick_logo.svg" alt="Bripick" width="72" />

# Bripick

개발자를 위한 블록형 이력서 빌더

[bripick.coreluma.kr](https://bripick.coreluma.kr)

</div>

<br />

<p align="center">
  <img src="docs/images/landing.webp" alt="Bripick 랜딩 페이지" width="900" />
</p>

## 개발 동기

채용 사이트에서 제공하는 이력서 양식은 개발자가 쓰기에 형식이 맞지 않는 부분이 많았고, 디자인도 마음에 들지 않았습니다.
그래서 예전에는 제 취향대로 가독성을 높인 템플릿을 Figma로 만들어 두고, 거기에 내용을 채워 PDF로 내보내 썼습니다.

이번에 이력서를 다시 쓰면서 Figma 방식의 불편함이 크게 느껴졌습니다. 세세한 조정은 가능하지만, 내용을 고칠 때마다 페이지 넘김 같은 것을 하나하나 손으로 맞춰야 했습니다.
이 과정을 서비스로 만들면 제가 직접 쓰고 싶은 도구가 생기고, 써 보고 싶던 기술 스택과 그동안 제대로 해 보지 못한 서버 작업도 경험할 수 있겠다고 생각했습니다.
무엇보다 제가 첫 번째 사용자라서, 어떤 기능이 필요하고 어디가 불편한지 직접 판단하며 완성도를 높일 수 있었습니다.

## 주요 기능

- 블록 편집: 프로필, 경력, 프로젝트, 기술 스택, 학력, 자격증, 자유 텍스트, 페이지 나누기 블록을 추가하고 드래그로 순서를 바꿉니다.
- A4 미리보기: 입력하는 동안 A4 용지 단위로 쪽이 나뉘어 보입니다. 블록 묶어두기, 새 페이지에서 시작 옵션으로 쪽 나눔 위치를 정할 수 있습니다.
- PDF 저장: 편집 화면과 같은 줄바꿈, 같은 쪽 나눔으로 저장됩니다.
- 템플릿과 전역 설정: Modern / Minimal 템플릿, 서체 4종, 포인트 컬러, 글자 크기와 여백을 템플릿마다 따로 저장합니다.
- 텍스트 서식: 글자를 선택하면 굵게, 글자색, 링크 도구가 뜹니다. 불릿은 Enter로 나누고 Tab으로 들여씁니다. 실행 취소/다시 실행을 지원합니다.
- 숨기기: 지원하는 곳에 맞지 않는 경력이나 프로젝트를 지우지 않고 숨깁니다. 숨긴 항목은 PDF와 공개 링크에 나오지 않습니다.
- 링크 공유: 게시하면 `/resume/{slug}` 주소가 생깁니다. 공개 이력서는 검색엔진에 색인되지 않게 막았습니다.
- 계정: 가입 없이 쓸 수 있고, Google·카카오로 로그인하면 계정에 저장됩니다. 로그인 전에 쓰던 이력서는 계정으로 가져올 수 있고, JSON 백업도 됩니다.
- PWA: 앱으로 설치할 수 있고, 인터넷이 끊겨도 마지막으로 연 에디터에서 계속 작성할 수 있습니다.

## 화면

블록을 선택하면 오른쪽 패널에서 그 블록을 편집합니다.

<img src="docs/images/editor-block.webp" alt="블록을 선택해 편집하는 화면" width="900" />

문서 전역 설정에서 템플릿, 서체, 색, 글자 크기, 여백을 바꿉니다.

<img src="docs/images/editor-global-style.webp" alt="문서 전역 설정 패널" width="900" />

같은 내용을 템플릿만 바꿔 본 모습입니다.

<table>
  <tr>
    <td align="center"><img src="public/landing/resume-modern.webp" alt="Modern 템플릿" width="420" /><br /><sub>Modern</sub></td>
    <td align="center"><img src="public/landing/resume-minimal.webp" alt="Minimal 템플릿" width="420" /><br /><sub>Minimal</sub></td>
  </tr>
</table>

내용이 길어지면 A4 단위로 쪽이 나뉩니다.

<img src="docs/images/editor-pages.webp" alt="여러 쪽으로 나뉜 A4 미리보기" width="900" />

샘플 이력서를 PDF로 저장한 결과(1~2쪽)입니다.

<img src="docs/images/pdf-export.webp" alt="PDF로 저장한 이력서 1~2쪽" width="900" />

## 기술 스택

- Next.js 16 (App Router, Route Handlers), React 19, TypeScript
- Zustand: 이력서 상태, 로컬 저장(`persist`), 실행 취소 히스토리
- Tailwind CSS 4, CSS Modules
- Supabase: Auth, PostgreSQL, Row Level Security
- Service Worker (PWA), Resend (피드백 메일), Google Analytics 4
- 배포: `output: "standalone"` 빌드를 Nginx 뒤에서 systemd로 실행

## 구조

```text
브라우저 (Zustand 스토어, localStorage)
  └─ fetch ─▶ Next.js Route Handlers (/api/auth, /api/resumes, /api/feedback)
                └─ server/resumes/*.service.ts  (검증, 소유권 확인)
                     └─ server/supabase/server.ts (서버 전용 Supabase 클라이언트)
                          └─ Supabase Auth / PostgreSQL + RLS
```

브라우저는 Supabase를 직접 부르지 않고 같은 출처의 Next.js API만 호출합니다. Supabase 키는 서버에서만 읽습니다.
문서를 고칠 권한은 서비스 코드에서 `owner_id === user.id`로 확인하고, DB의 RLS 정책이 같은 규칙을 한 번 더 지킵니다.
자세한 흐름은 [docs/publishing-architecture.md](docs/publishing-architecture.md)에 적어 두었습니다.

```text
src/
├─ app/            # 페이지와 API (/, /editor, /login, /resume/[slug], /api/*)
├─ components/
│  ├─ editor/      # 캔버스(ResumeCanvas), 편집 패널, 전역 설정, 서식 도구
│  ├─ auth/        # 로그인, 게스트/계정 작업공간 동기화
│  └─ pwa/         # 서비스 워커 등록
├─ server/         # 서버 전용 코드 (인증, 게시, 검증, Supabase)
├─ store/          # Zustand 스토어
└─ types/          # 이력서 타입
public/sw.js       # 서비스 워커
supabase/          # 스키마와 RLS 정책
```

## 고민했던 문제

### 화면과 PDF를 똑같이 맞추기

Figma에서 가장 불편했던 게 쪽 나눔이라, 이 부분에 시간을 가장 많이 썼습니다.

쪽 나눔은 블록 높이를 실제로 재서 A4 한 장에 들어갈 만큼 나누는 방식으로 직접 만들었습니다. 그런데 블록이 두 쪽에 걸쳐 나뉘면 위아래 여백이 달라지고, 웹폰트가 늦게 로드되면 높이가 또 바뀌었습니다. 그래서 한 번 나눈 뒤 다시 재고 다시 나누는 과정을 몇 번 반복해서, 넘치지 않으면서 쪽 수가 가장 적은 배치를 고르게 했습니다.

PDF는 브라우저 인쇄로 만듭니다. 처음에는 인쇄할 때 종이 폭을 210mm로 맞췄는데, 그러면 글자가 다시 배치되면서 줄바꿈과 쪽 나눔이 화면과 달라졌습니다. 지금은 화면에서 배치한 종이를 그대로 두고 `zoom`으로 A4 크기에 맞게 줄여서, 화면에서 본 것과 같은 PDF가 나옵니다.

### contentEditable 불릿 편집과 한글 입력

불릿을 한 줄씩 편집하면서 Enter를 누르면 새 불릿으로 나뉘고, 맨 앞에서 Backspace를 누르면 앞 줄과 합쳐지도록 키 입력을 직접 처리했습니다.

특히 까다로웠던 건 커서가 튀는 문제였습니다. 한글을 입력하다 줄 수가 바뀌면 쪽 나눔이 다시 계산되고, 그 결과로 편집 영역이 다시 그려지면서 커서가 첫 불릿으로 돌아갔습니다. 포커스가 있고 화면 내용이 이미 최신이면 다시 그리지 않고, 꼭 다시 그려야 할 때는 커서 위치(몇 번째 줄, 몇 번째 글자)를 저장했다가 복원하도록 고쳤습니다.
또 한글은 조합 중에도 keydown이 발생하기 때문에, 조합 중(`isComposing`)인 Enter는 줄 나누기로 처리하지 않게 했습니다.

### 오프라인에서도 이어 쓰기

서비스 워커에서 요청 종류마다 캐시 방식을 나눴습니다. `/editor` 화면은 항상 서버에서 새로 받되 받을 때마다 사본을 저장해 두고, 인터넷이 끊기면 그 사본을 보여줍니다. 빌드마다 이름이 바뀌는 `/_next/static` 파일은 한 번 받으면 재사용하고, 개수가 많아지면 오래된 것부터 지웁니다. API와 로그인 요청은 캐시하지 않습니다.

로그인한 상태에서 오프라인이 되면 마지막으로 저장한 계정 사본을 열고, 다시 연결되면 그동안 바뀐 내용을 계정에 저장합니다.

## 로컬에서 실행하기

Node.js 20.9 이상이 필요합니다.

```bash
git clone https://github.com/hyunglee2/bripick.git
cd bripick
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

환경변수

- `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`: 로그인, 계정 저장, 링크 공유
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Google Analytics (선택)
- `RESEND_API_KEY`, `FEEDBACK_TO_EMAIL`, `FEEDBACK_FROM_EMAIL`: 피드백 메일 (선택)

Supabase 없이도 이력서 작성과 PDF 저장은 됩니다. 로그인과 링크 공유까지 쓰려면 Supabase에서 익명 로그인을 켜고 `supabase/schema.sql`을 실행하세요. 자세한 내용은 [supabase/README.md](supabase/README.md)에 있습니다.

```bash
npm run build      # 프로덕션 빌드 (next build --webpack)
npm run start      # 빌드 결과 실행
npm run lint       # ESLint
```
