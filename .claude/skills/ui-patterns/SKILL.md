---
name: ui-patterns
description: UI 패턴 사전 — 화면을 설계 · 구현할 때 '이 자리에 어떤 UI 를 쓸까'를 찾는다. 주제 25개 · 패턴 301개마다 무엇인지 · 쓸 때 · 쓰지 말 때 · 대신 쓸 것 · 접근성과 base 공통 컴포넌트 대응. 헷갈리는 UI 55쌍(토스트 / 스낵바, 필터 / 정렬, 닫기 / 뒤로 가기 등). "모달이랑 드로어 중 뭐 써?", "이 목록에 맞는 UI", "기간 선택 어떻게 해", "빈 화면 패턴", /design · /fullstack 계획에서 UI 를 고를 때, /audit 의 '패턴 목적' 점검. 코드는 고치지 않는다 — 고른 뒤 구현은 /design.
argument-hint: "[찾을 UI · 상황 · 패턴 이름]"
---

화면 하나에 쓸 UI 를 고를 때 읽는 사전이다. 통째로 읽지 않는다 — 목차에서 찾고 그 주제 파일의 그 패턴만 읽는다.

## 찾는 순서

1. `patterns/INDEX.md` 에서 상황에 맞는 주제 · 패턴 이름을 찾는다(한 줄 설명 · 우리 부품이 같이 있다). 이름을 모르면 `Grep` 으로 `patterns/` 에서 상황 낱말(예: "기간", "일괄", "저장 안 한")을 찾는다 — 패턴마다 '다른 이름'이 있다.
2. `patterns/<주제>.md` 에서 그 패턴 절만 읽는다: 쓸 때 · 쓰지 말 때 · 대신 쓸 것 · 접근성.
3. 비슷한 두 UI 사이에서 망설이면 `patterns/confusing-ui.md` 를 본다.
4. **우리 부품이 있으면 그것을 쓴다** — 절의 `우리 부품:` 이름은 `frontend/src/component/{admin,client}/ui/` 의 공통 컴포넌트다(만드는 화면 쪽 것, 위치 · props 는 `.claude/rules/frontend/components.md`). 없으면 새로 만들기 전에 `components.md` 목록을 한 번 더 본다. 그래도 없고 두 화면 이상에서 쓸 것이면 새 공통 컴포넌트 후보로 계획에 적는다(승인 대상).
5. **우리 규칙이 앞선다.** `.claude/rules/frontend/` 의 `conventions.md` · `components.md` · `design.md` · `loading.md` · `responsive.md` 와 다르면 우리 규칙을 따른다(절에 `우리 규칙이 앞섬:` 표시가 있는 곳 — 토스트 · 되돌리기 · 확인 창 · 떠오르는 칸 이름 · 로딩 표시 등).
6. 차트는 공용 부품을 두지 않는다 — `data-viz.md` 는 고를 때 판단용이다.

## 고른 뒤 남길 것

- 계획에 `자리 → 패턴(slug) → 우리 부품` 으로 적는다(예: 줄 편집 → `drawer` → `Drawer`). 다른 세션과 같은 말을 쓴다.
- 접근성 줄은 구현 확인 목록으로 옮긴다(`/audit` 이 본다).

## 고른 주제 · 뺀 주제

- 넣음(25): 오버레이 · 화면 배치 · 이동 구조 · 콘텐츠 펼침 · 목록과 표 · 카드와 갤러리 · 텍스트 입력 · 선택 컨트롤 · 특수 입력 · 버튼과 상태 · 알림과 피드백 · 로딩 · 인디케이터 · 빈 화면과 오류 · 위험한 동작과 되돌리기 · 떠남과 다시 옴 · 검색과 탐색 · 데이터 시각화 · 가입과 로그인 · 설정과 권한 · 첫 실행 · 주문과 결제 · 가격과 할인 표시 · AI 화면 · 다크 패턴(하지 말 것) + 헷갈리는 UI
- 뺌(14): 글자 모션 · 제스처 · 화면 전환과 움직임 · 완료와 보상 · 반응과 공유 · 예약 · UX 법칙 · 인지 편향 · 습관과 동기 · 가격의 심리 · 디자인 스타일 · 글자 스타일 · 아이콘 이름 · UX 리서치 — 관리 화면 · 서비스 화면에서 UI 를 고르는 판단 근거로 쓰기 어렵다. 필요해지면 원본 사이트에서 본다.

## 다시 만들기

원본이 바뀌거나 공통 컴포넌트가 늘면 `scripts/extract.py`(원본 저장소 → JSON) · `scripts/gen_docs.py`(JSON → `patterns/*.md`)로 다시 만든다. 손으로 고칠 것은 `gen_docs.py` 의 `OURS`(우리 부품 대응) · `NOTE`(우리 규칙이 앞서는 곳)에만 둔다 — md 를 직접 고치면 다음 생성 때 사라진다. 원본 코드는 실행하지 않고 글자로만 읽는다.

```
git clone --depth 1 https://github.com/ydj515/ui-pattern-atlas <임시 폴더>/repo
python -I .claude/skills/ui-patterns/scripts/extract.py <임시 폴더>/repo <임시 폴더>/atlas.json
python -I .claude/skills/ui-patterns/scripts/gen_docs.py <임시 폴더>/atlas.json <임시 폴더>/repo .claude/skills/ui-patterns/patterns
```

`gen_docs.py` 는 `OURS` · `NOTE` 에 원본에 없는 slug 가 있으면 실패한다.

## 출처

UI Pattern Atlas — https://ui-pattern-atlas.pages.dev/ · https://github.com/ydj515/ui-pattern-atlas (f636e65, 2026-11-30). MIT License, Copyright (c) 2026 ydj515 — 전문 `LICENSE-ui-pattern-atlas`. 패턴 설명 · 가이드 문구를 고른 주제만 옮겼다.
