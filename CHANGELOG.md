# CHANGELOG

템플릿은 파생 프로젝트에서 검증된 변경을 되가져오는 방식으로 갱신합니다. 날짜별로 무엇을 왜 바꿨는지만 적습니다.

## 2026-12-16

- `zz_claude_guide.md` "외부 스킬에서 가져온 것" 표에 Decepticon(자율 레드팀 에이전트) 행. 설치하지 않고 가져온 장치도 없다. 검토한 후보 2개(규칙별 강제 수단 표, 파이썬 `# type: ignore` 검사)도 안 가져온 이유를 적었다.

## 2026-12-15

- 영상 스킬 `/promo` · `/teaser`: 장면 내용에 맞게 배치 9종 · 등장 7종 · 순서 · 속도 · 전환을 고르는 기준 `promo/references/direction.md`, 배치 틀 `promo/assets/layouts.css`(가로 · 세로 · 정사각형), 부품 `V.enter` · `V.photo` · `V.count` · `V.hold`. 렌더 전 자동 검사가 글 안전 영역과 모든 장면이 같은 등장인 것을 알린다. 비율은 `timeline.js` 의 `SIZE` — 그전에는 1920x1080 으로 고정돼 세로 · 정사각형 옵션이 실제로는 되지 않았다. 시험용 화면으로 세 비율을 렌더해 확인했고, 실제 프로젝트 화면으로는 만들어 보지 않았다.
- `CLAUDE.md`: 원칙 14(`cd … &&` 금지 · 파일 수정은 Edit · Write)를 지웠다. 원칙이 든 `CLAUDE.md` 를 쓴 세션 2개도 파일 수정의 65% · 86% 를 셸 heredoc · 인라인 파이썬으로 했고, 원칙 없는 세션과 같은 꼴이었다. 원칙의 이유(승인창)는 auto 모드에서 생기지 않는다.
- `zz_docs/HARNESS.md`: 첫 회고 3행 · 두 번째 회고 1행 판정 칸에 이번 숫자, 다섯 번째 회고 절.

## 2026-12-01

- `.claude` · `CLAUDE.md` 바꾼 것 없음 — 정기 하네스 회고에서 고칠 근거(2세션 이상 반복)가 없었다.
- `zz_docs/HARNESS.md`: 세 번째 회고의 `harvest_sessions.py` 수정 판정 도움(따로 넘긴 합 = 함께 넘긴 수 = 기록을 따로 센 수)과 네 번째 회고 절.

## 2026-11-15

- `harvest_sessions.py`: 세션의 프로젝트를 첫 `cwd` 가 아니라 가장 많이 나온 최상위 `cwd` 로 정한다(Git Bash 모양 `/c/…` 도 맞춤) — scratch 에서 시작해 프로젝트로 옮긴 세션을 0개로 셌다. 같은 메시지(`uuid`)는 한 번만, 세션은 줄의 `sessionId` 로 센다 — 갈래 세션이 앞 기록을 통째로 복사해 실패 · 거부를 두 번씩 셌다. 대화 줄만 센다 — uuid 없는 요청 사본 줄이 같은 결과를 또 담았다. 기간 밖 파일은 cwd 를 읽기 전에 뺀다. `--self-test` 회귀 시험 11개(고친 곳을 하나씩 되돌리면 각각 실패).
- `zz_docs/HARNESS.md`: 두 번째 회고 판정(섞임 2)과 세 번째 회고 절.

## 2026-11-01

- 훅 7개(`check_touched_file` · `block_sensitive_edits` · `block_dangerous_bash` · `ask_paid_api` · `hint_on_failure` · `check_verify_before_stop` · `session_context`)가 입력을 `sys.stdin.buffer` 로 받아 UTF-8 로 푼다. Windows 한국어 PC 의 stdin 기본은 cp949 라, 한글이 든 Edit 은 바뀐 줄을 못 찾아 파일 전체를 다시 잡았고, 경로에 한글이 있으면 민감 파일 차단 훅이 죽어(exit 1) 막지 못했다. 막는 경우 · 통과하는 경우를 샘플로 시험함.
- `harvest_sessions.py`: `--project` 로 찾은 기록 폴더에서 세션의 첫 `cwd` 가 그 프로젝트 안인 것만 센다(같은 길이 한글 이름 프로젝트는 기록 폴더 이름이 겹친다). 같은 폴더를 여러 번 넘겨도 한 번만 센다.
- `zz_docs/HARNESS.md`: 첫 회고 판정(도움 2 · 섞임 3)과 두 번째 회고 절.

## 2026-10-23

- 보안 감사 스킬 `/security-audit` 추가. Cloudflare 의 security-audit-skill(github.com/cloudflare/security-audit-skill, MIT, 커밋 `c1c8a8c` 2026-09-14)을 `.claude/skills/security-audit/` 에 그대로 넣었다 — 참고 문서 14개 · `report-schema.json` · 검사 스크립트 2개 · 시험 2개 · `LICENSE` 는 원본 그대로, `SKILL.md` 는 원본 본문 앞에 한국어 머리말과 "이 저장소에서 쓰는 법" 절만 더함. 기본은 보안 질문에 답하는 안내 모드, 명시하면 6단계 전체 감사(결과는 저장소 밖 `~/security-audit-skill/<repo>/run-N`). OS 샌드박스가 없는 Windows PC 에서는 대상 코드를 실행하지 않고 실행이 필요한 단서는 needs_validation 으로 남긴다. 원본의 research · general 에이전트는 `be-researcher` · `fe-researcher` · `security-reviewer` 로 대응. Windows node 에는 `O_NOFOLLOW` 가 없어 검사 스크립트 CLI 가 파일을 열지 않으므로 같은 검사 함수를 부르는 대체 명령을 적었다.
- `CLAUDE.md` 스킬 표에 한 줄(7,960자 → 7,940자), `.claude/README.md` · `README.md` · `zz_claude_guide.md` 에 사용법. 훅 · 권한은 그대로.

## 2026-10-22

- 하네스 회고 장치 (Google Research Harness² 의 방법을 옮김: 모델은 그대로 두고, 실행 기록을 근거로 `.claude` 를 고치고, 효과를 다음 회고에서 판정). 새 스킬 `/retro`, 세션 기록 요약 `.claude/scripts/harvest_sessions.py`, 하네스 검사 `.claude/scripts/check_harness.py`(스킬 · 에이전트 머리말, 가리키는 파일, 훅 경로, 상시 문서 8,000자 상한), 기록 `zz_docs/HARNESS.md`.
- 훅 `check_touched_file.py` 는 이번에 바뀐 줄만 알리고 주석 속 글자는 보지 않는다 (같은 줄이 한 세션에 13번씩 다시 잡히던 문제, 주석 속 색 코드 오탐). 새 훅 `hint_on_failure.py`(PostToolUseFailure)는 셸 따옴표 · heredoc 깨짐, cp949 인코딩, venv 아닌 python, PowerShell 경로의 `[ ]` 실패 뒤에 고치는 법 한 줄을 붙인다.
- `CLAUDE.md` 11,583자 → 7,960자. `.claude/README.md` 와 겹치는 표 · 문장을 빼고 스킬 표는 상황 → 스킬 한 줄씩. `/teaser` · `/promo` 의 없는 `rules/frontend/copy.md` 참조를 고침.

## 2026-10-12

- 반응형 기준 `.claude/rules/frontend/responsive.md` 추가. 휴대폰 · 패드 · 데스크톱 구간(Tailwind 기본)과 대표 기기, 휴대폰 먼저 쓰고 넓히기, lg 미만에서 바뀌는 배치(메뉴 · 사이드바 · 표 · 모달 · 필터), 기능을 휴대폰에서 숨기지 않기, hover 로만 되는 기능 금지 · 손가락 영역, 입력 · 가상 키보드 · IME, 안전 영역 · 가로 방향, 확인 폭(360 · 390 · 844×390 · 768 · 1024 · 1280). `CLAUDE.md` 규칙 표 · `conventions.md` · `design.md` · `/design` · `/test` · `fe-ui-builder` · `fe-ui-auditor` 에 연결 (다른 프로젝트에서 되가져옴).

## 2026-10-08

- 로딩 표시 기준 `.claude/rules/frontend/loading.md` 추가. 대기 시간별(0.1 · 1 · 3 · 10초)로 스피너 · 스켈레톤 · 진행률 · 취소 중 무엇을 쓸지, 깜빡임 막기(약 300ms 뒤 표시 · 500ms 유지), 다시 조회는 스켈레톤으로 덮지 않기, 움직임 줄이기 설정, 접근성, 15 ~ 30초 타임아웃. 아직 없는 장치(진행률 컴포넌트 · 표시 지연 훅 · 요청 타임아웃)는 만들 때 승인 대상으로 표시. `CLAUDE.md` 규칙 표 · `components.md`에 연결.

## 2026-09-29

- Claude 작업 규칙 추가 (`CLAUDE.md` 원칙 12~14): 과금되는 외부 API는 모델 · 횟수 · 금액을 말하고 허락받은 뒤 호출, 이모지 금지, git 명령은 파이프 없이 단독. 완료 보고에서 규칙 · 설정 · 문서 변경은 이전 · 이후 표로.
- 훅 `ask_paid_api.py`: 명령이나 실행하는 스크립트에 유료 생성 API(Gemini 이미지 · Lyria · Veo, Stability, ElevenLabs, OpenAI 이미지 · 오디오) 호출이 있으면 실행 전에 승인창을 띄운다. 무료 호출은 통과.

## 2026-09-28

- Claude Code 설정 포함. `.claude/`(규칙 6 · 스킬 16 · 에이전트 11 · 훅 6 · 권한), `CLAUDE.md`, `zz_claude_guide.md`, `zz_docs/` 뼈대. 구성과 흐름은 `.claude/README.md`. 새 프로젝트에서 `/feature` · `/design` · `/fullstack` · `/fix` · `/verify` · `/review`를 바로 쓸 수 있다.
- 보안: `/api/user/me`가 비밀번호 해시를 내보내던 문제, OAuth 사용자의 일반 로그인이 500을 내던 문제, Google · Kakao 토큰 응답 검사 위치.
- 에러 처리 통일. 백엔드는 예상한 실패를 모두 `fail(메시지, 에러코드, 상태코드)`로 내고, 프론트는 `ApiError` 하나로 받는다. 조회 실패는 `ErrorState` + 다시 시도, 빈 목록은 `EmptyState`. 에러 코드 목록은 `zz_docs/LOGIC.md`.
- TypeScript `strict` 켬. 남아 있던 고정색을 테마 토큰으로 교체, 다크모드 danger 버튼 글자 대비 1.9:1 → 9.3:1.
- 소셜 로그인 컴포넌트를 `hooks/auth/` → `component/client/auth/`로 이동(훅이 아니라 컴포넌트). 안 쓰던 `App.css` · Apple SDK · `core/database/redis.py` 제거.
- 마이크 오디오 워크릿(`public/audio/resamplePcmProcessor.js`) 추가. 없어서 `useAudioWs`가 동작하지 않았다.
- CORS 허용 주소 · 운영 쿠키 도메인을 환경변수로(`PROD_CORS_ORIGINS` · `PROD_COOKIE_DOMAIN`).
- 검사 스크립트: `backend/scripts/check_routes.py`(등록된 API 목록), `frontend/scripts/check_contrast.py`(색 토큰 대비, 라이트 · 다크).

## 2026-09-22

- 빈 리비전 자동 삭제가 작동하지 않던 문제. alembic 템플릿이 `upgrade`/`downgrade` 마다 docstring 을 넣기 시작하면서, 내용 판정이 docstring 을 본문으로 세어 빈 리비전도 "내용 있음" 이 됐다. 판정에서 주석과 함께 docstring 도 제외한다. 그동안 모델 변경 없이 `migrate.sh` 를 돌릴 때마다 빈 리비전이 쌓이고 DB 에 그대로 적용되고 있었다.
- `cryptography` 를 requirements 에 추가. MySQL 8 의 기본 인증 방식(`caching_sha2_password`) 은 pymysql/aiomysql 단독으로 처리하지 못해, 없으면 DB 접속 자체가 `RuntimeError` 로 끊긴다. 그동안은 다른 패키지에 딸려 우연히 설치돼 있었을 뿐이라, 새 PC 에서 `pip install -r requirements.txt` 만 하면 모든 API 가 500 이 됐다.

## 2026-09-17

- 관리자 사이드바 접힘 · 펼침 전환 중 반대쪽 hover 토글이 잠깐 비치던 문제. 전환 시간 동안 토글을 그리지 않는다.
- Skeleton · PageSkeleton 공통 컴포넌트 추가. 첫 조회는 스피너 대신 실제 레이아웃과 같은 골격을 그려 데이터가 와도 화면이 튀지 않게 한다. 기존 스켈레톤 색 토큰을 그대로 사용.
- 공개판 정리. 비밀값은 `.env.example` 로 키 이름만 남기고, 개발 중 확인용 페이지와 내부 문서를 제외.
- README 에 새 프로젝트로 쓸 때 바꿀 항목(프로젝트명 · DB · OAuth · 쿠키 도메인 · CORS · 테마) 정리.

## 2026-09-02

- 다크모드 도입. 테마 훅과 헤더 토글을 두고, 첫 페인트 전에 테마를 적용하는 인라인 스크립트로 새로고침 깜빡임을 제거.
- 팔레트를 slate + blue 에서 zinc 모노톤으로 교체. 버튼 색(main · sub1 · sub2)을 CSS 변수로 토큰화해 다크모드에서 자동 전환.
- 모달 · 알림 · 토스트 · 입력 · 셀렉트 · 캘린더 · 토글 · 표 · 페이지네이션 · 로그인 · 레이아웃을 시맨틱 색 토큰으로 통일. 파생 프로젝트에서 라이트 전용 색이 남아 다크모드에서 글자가 보이지 않던 문제의 재발 방지.
- 캘린더 팝업의 테두리 · 폭 · 선택 날짜 색을 다른 입력 컴포넌트와 같은 토큰으로 맞춤.
- 마이그레이션 스크립트 안정화. 헤드가 갈라지면 자동 병합하고, autogenerate 전에 upgrade 를 먼저 실행해 뒤처진 DB 에서 잘못된 diff 가 생기는 것을 방지. 빈 리비전은 자동 삭제.
- 외래키가 참조하는 인덱스 · 컬럼을 지우는 리비전이 제약에 막히던 문제(MySQL errno 1553). autogenerate 후처리에서 참조 제약 삭제를 리비전 앞에 자동 주입.
- 관리자 계정 스크립트가 `.env` 의 CRLF, mysql 경로 부재, 히어독 변수 확장으로 인한 Argon2 해시 깨짐에 대응.
- 쉘 스크립트를 `.gitattributes` 로 LF 고정. Windows 체크아웃에서 CRLF 로 바뀌어 bash 실행이 실패하던 문제.

## 2026-09-01

- 파생 프로젝트에서 발견한 공통 컴포넌트 수정을 반영.

## 2026-05-06

- 공통 컴포넌트와 관리자 레이아웃 보강.

## 2026-04-21 ~ 04-24

- 최초 구성. FastAPI + SQLAlchemy(async) + Alembic 백엔드와 React + Vite 프론트, JWT · Google · Kakao 인증, 사용자 · 관리자 모듈, 요청 단위 DI(provider), 공통 UI 컴포넌트 세트.
