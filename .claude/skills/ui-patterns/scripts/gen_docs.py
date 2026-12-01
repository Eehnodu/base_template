"""atlas.json + roadmapData(헷갈리는 UI) → .claude/skills/ui-patterns/patterns/*.md

사용: python -I gen_docs.py <atlas.json> <ui-pattern-atlas 저장소> <patterns 폴더>
원본 저장소 코드는 실행하지 않고 글자로만 읽는다.
"""
import json, re, sys
from pathlib import Path

src_json, repo, outdir = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
items = json.loads(src_json.read_text(encoding="utf-8"))
by_slug = {i["slug"]: i for i in items}

# 고른 주제: 관리 화면 · 서비스 화면에 쓰는 것. 심리 · 글자 모션 · 제스처 · 디자인 스타일 · 아이콘 이름 · UX 리서치 ·
# 완료와 보상 · 반응과 공유 · 예약 · 움직임은 판단 근거로 쓰기 어려워 뺐다
TOPICS = [
    ("overlay", "오버레이", "지금 화면 위에 잠깐 띄우는 창과 말풍선"),
    ("layout", "화면 배치", "화면을 나누고 고정하는 방법"),
    ("navigation", "이동 구조", "지금 위치를 보여 주고 다른 화면으로 잇는 길"),
    ("disclosure", "콘텐츠 펼침", "긴 내용을 나눠 두고 필요한 만큼만 펼치기"),
    ("list-table", "목록과 표", "여러 항목을 나열하고 비교하는 화면"),
    ("card-gallery", "카드와 갤러리", "이미지와 내용을 묶어 보여 주는 화면"),
    ("text-input", "텍스트 입력", "글자와 숫자를 직접 입력받는 칸"),
    ("selection", "선택 컨트롤", "켜고 끄거나 하나를 고르는 컨트롤"),
    ("special-input", "특수 입력", "날짜 · 파일 · 색처럼 형식이 정해진 입력"),
    ("button", "버튼과 상태", "누를 수 있는 것과 그 상태"),
    ("feedback", "알림과 피드백", "작업 결과와 오류를 알려 주는 메시지"),
    ("loading", "로딩", "기다리는 동안 보여 주는 상태"),
    ("indicator", "인디케이터", "상태와 개수를 작게 알려 주는 표시"),
    ("empty-error", "빈 화면과 오류", "비었거나 실패했을 때의 화면"),
    ("risky-actions", "위험한 동작과 되돌리기", "지우기 · 일괄 작업 · 충돌처럼 되돌리기 어려운 동작"),
    ("leave-return", "떠남과 다시 옴", "저장 안 한 변경 · 자동 로그아웃 · 이어 하기"),
    ("search-discovery", "검색과 탐색", "검색을 시작하고 결과를 좁히는 화면"),
    ("data-viz", "데이터 시각화", "숫자의 차이 · 변화 · 구성비를 보여 주는 화면 (공용 차트 부품은 없다 — 고를 때 판단용)"),
    ("auth", "가입과 로그인", "가입 · 로그인 · 비밀번호 · 인증"),
    ("settings", "설정과 권한", "설정 목록 · 알림 · 개인정보 · 권한"),
    ("onboarding", "첫 실행", "처음 온 사람이 길을 찾게 돕는 화면"),
    ("checkout", "주문과 결제", "담고 결제하고 받고 되돌리는 화면 (쇼핑몰)"),
    ("pricing-display", "가격과 할인 표시", "가격 · 혜택 · 조건 표시 (쇼핑몰)"),
    ("ai", "AI 화면", "AI 와 대화하고 결과를 다루는 화면 (AI 기능)"),
    ("dark-patterns", "다크 패턴", "하지 말 것 — 사용자를 속이는 화면"),
]

# base 공통 컴포넌트(frontend/src/component/{admin,client}/ui/)와 대응 — 있으면 새로 만들지 말고 이것을 쓴다.
# 이름 · 위치 · props 는 .claude/rules/frontend/components.md
OURS = {
    # 원래 있던 것
    "modal-dialog": "Modal · FormModal", "confirmation-dialog": "Modal(primaryVariant=\"danger\")",
    "alert-dialog": "Modal", "toast": "Toast", "button": "Button",
    "loading-button": "Button(disabled={isPending})", "disabled-button": "Button(disabled)",
    "text-field": "InputBox", "textarea": "TextareaBox",
    "select": "SelectBox", "date-picker": "Calendar", "combobox": "ComboBox", "checkbox": "Checkbox",
    "switch": "Toggle", "pagination": "Pagination", "data-table": "Table",
    "empty-state": "EmptyState", "no-results": "EmptyState", "no-filter-results": "EmptyState",
    "error-state": "ErrorState", "inline-validation": "InputBox(error · errorMessage)",
    "skeleton": "Skeleton · PageSkeleton", "loading-overlay": "Loading · LoadingOverlay",
    "sidebar-layout": "admin 레이아웃(layout/sideBar)", "sidebar-navigation": "admin 레이아웃(layout/sideBar)",
    "social-sign-in": "client/auth 의 Google · Kakao 로그인 버튼", "theme-switcher": "useTheme",
    # 2026-12-02 더한 것
    "tooltip": "Tooltip", "popover": "Popover", "dropdown-menu": "DropdownMenu", "kebab": "DropdownMenu",
    "drawer": "Drawer", "alert-banner": "Alert", "callout": "Alert(variant=\"callout\")",
    "error-summary": "ErrorSummary", "progress-bar": "ProgressBar", "breadcrumb": "Breadcrumb",
    "stepper": "Stepper", "accordion": "Accordion", "disclosure": "Disclosure",
    "description-list": "DescriptionList", "search-field": "SearchField", "file-upload": "FileUpload",
    "upload-queue": "useUploadQueue · UploadQueue", "date-range-picker": "DateRangePicker",
    "multi-select": "MultiSelect", "unsaved-changes": "useUnsavedChanges",
    "selectable-table": "useBulkSelection · BulkBar", "bulk-actions": "useBulkSelection · BulkBar",
    "quick-date-chips": "DateRangePicker",
    # 2026-12-02 2차로 더한 것
    "radio-group": "RadioGroup", "number-stepper": "NumberStepper", "password-field": "PasswordField",
    "otp-input": "OtpInput", "input-mask": "MaskedInput · formatMask", "tag-input": "TagInput",
    "repeatable-fields": "RepeatableFields", "inline-edit": "InlineEdit", "multi-step-form": "useMultiStepForm · Stepper",
    "slider": "Slider", "range-slider": "RangeSlider", "filter-chip": "FilterChips", "time-picker": "TimePicker",
    "month-picker": "MonthPicker", "calendar": "ScheduleCalendar", "copy-button": "CopyButton", "icon-button": "IconButton",
    "split-button": "SplitButton", "toggle-button": "ToggleButton", "timeline": "Timeline", "sortable-list": "SortableList",
    "tree-view": "TreeView", "read-more": "ReadMore", "status-dot": "StatusDot", "unread-indicator": "UnreadIndicator",
    "avatar": "Avatar", "avatar-group": "AvatarGroup", "password-strength-meter": "PasswordStrengthMeter",
    "search-term-highlight": "Highlight", "spinner": "Spinner", "delayed-spinner": "useDelayedFlag",
    "top-loading-bar": "TopLoadingBar", "autosave-indicator": "AutosaveIndicator", "session-timeout": "SessionTimeoutModal",
    "offline-state": "useOnlineStatus · OfflineBanner", "split-view": "SplitView", "sticky-action-bar": "StickyActionBar",
    "back-to-top": "BackToTop", "settings-list": "SettingsList", "tabs": "Tabs · TabPanel", "scrollable-tabs": "Tabs",
    "overflow-tabs": "Tabs(overflow=\"menu\")", "progress-toast": "Toast(progress)",
}

NOTE = {  # base 규칙과 다른 곳 — base 규칙(.claude/rules/frontend/*)이 앞선다
    "toast": "base 규칙: 저장 · 삭제의 성공 · 실패를 Toast 로 알린다(conventions.md 에러 처리). 사용자가 꼭 읽고 결정해야 하는 실패는 Modal. 마우스 · 포커스가 있는 동안은 닫히지 않는다(Toast 가 한다).",
    "undo": "base 규칙: 되돌릴 수 없는 삭제는 확인 Modal(primaryVariant=\"danger\") 한 번. 되돌리기 토스트는 휴지통 · 복구가 있는 기능에서만 더한다.",
    "hold-to-confirm": "base 규칙: 길게 누르기만으로 되는 기능을 두지 않는다(responsive.md 3절) — 확인 Modal.",
    "type-to-confirm": "base 규칙: 기본은 확인 Modal. 이름을 쳐서 확인하는 것은 계정 · 데이터 통째 삭제처럼 아주 큰 것에만.",
    "floating-label": "base 규칙: 칸 이름은 칸 위나 왼쪽에 늘 보이게 둔다. 떠오르는 이름표 · placeholder 만으로 이름을 대신하지 않는다.",
    "infinite-scroll": "admin 목록은 Pagination 이 기본이다.",
    "date-input": "base 에는 날짜 하나만 고르는 칸이 따로 없다 — Calendar(기간)를 쓰거나, 두 화면 이상에서 필요하면 공통 컴포넌트 후보로 올린다(승인 대상).",
    "loading-overlay": "base 규칙: 화면 전체 오버레이(Loading)는 조작을 막아야 하는 저장 · 삭제에만, 한 영역만 막으면 LoadingOverlay. 1초 미만 작업에는 쓰지 않는다(loading.md 1절).",
    "spinner": "base 규칙: 첫 조회는 스켈레톤, 0.1 ~ 1초 작업은 버튼 비활성, 3초 이상은 진행률(loading.md 1절).",
}


def esc(s):
    return (s or "").replace("|", "\\|").strip()


def pattern_md(p):
    out = [f"### {p['nameKo']} · {p['name']}  `{p['slug']}`", ""]
    out.append(p["description"] or p["summary"] or "")
    if p["slug"] in OURS:
        out.append(f"\n**우리 부품:** `{OURS[p['slug']]}`")
    if p["slug"] in NOTE:
        out.append(f"\n**우리 규칙이 앞섬:** {NOTE[p['slug']]}")
    if p["aliases"]:
        out.append(f"\n다른 이름: {', '.join(p['aliases'][:8])}")
    for title, key in (("쓸 때", "whenToUse"), ("쓰지 말 때", "whenNotToUse"), ("접근성", "accessibility")):
        if p[key]:
            out.append(f"\n{title}")
            out += [f"- {x}" for x in p[key]]
    if p["alternatives"]:
        out.append("\n대신 쓸 것")
        out += [f"- {a['name']}(`{a['slug']}`) — {a['reason']}" for a in p["alternatives"] if a.get("name")]
    out.append("")
    return "\n".join(out)


outdir.mkdir(parents=True, exist_ok=True)
index = []
total = 0
for cid, label, desc in TOPICS:
    ps = [i for i in items if i["category"] == cid]
    total += len(ps)
    body = [f"# {label} ({len(ps)}개)", "", desc, "",
            "원본: UI Pattern Atlas(MIT) — 출처와 라이선스는 `../SKILL.md` 끝. 우리 규칙과 다르면 우리 규칙이 앞선다.", ""]
    body += ["| 패턴 | 한 줄 | 우리 부품 |", "|---|---|---|"]
    body += [f"| {p['nameKo']} (`{p['slug']}`) | {esc(p['summary'])} | {OURS.get(p['slug'], '')} |" for p in ps]
    body.append("")
    body += [pattern_md(p) for p in ps]
    (outdir / f"{cid}.md").write_text("\n".join(body), encoding="utf-8")
    index.append((cid, label, desc, ps))

# 헷갈리는 UI — roadmapData 의 '헷갈리는 UI' 묶음
rd = (repo / "src/entities/pattern/catalog/roadmapData.ts").read_text(encoding="utf-8")
start = rd.index('nameKo: "헷갈리는 UI"')
seg = rd[start:]
nxt = re.search(r"\n  \},\n  \{\n", seg)
seg = seg[: nxt.start()] if nxt else seg
STR = r'"(?:\\.|[^"\\])*"'
comps = []
for obj in re.findall(r"\{\s*nameKo:([\s\S]*?)\n\s*\}", seg)[1:]:
    get = lambda k: (re.search(rf"\b{k}:\s*((?:{STR}\s*)+)", "nameKo:" + obj) or [None, None])[1]
    nk, dsc, grp = get("nameKo"), get("description"), get("group")
    j = lambda s: "".join(x[1:-1] for x in re.findall(STR, s)) if s else ""
    if nk:
        comps.append((j(grp), j(nk), j(get("name")), j(dsc)))
cbody = [f"# 헷갈리는 UI ({len(comps)}쌍)", "", "비슷해 보이는 두 UI 의 차이 — 화면 이름을 정하거나 이야기할 때 같은 말을 쓰려고 본다.", "",
         "원본: UI Pattern Atlas(MIT). 우리 규칙과 다르면 우리 규칙이 앞선다.", ""]
g0 = None
for g, nk, nm, dsc in comps:
    if g != g0:
        cbody += ["", f"## {g or '기타'}", "", "| 쌍 | 차이 |", "|---|---|"]
        g0 = g
    cbody.append(f"| {esc(nk)} ({esc(nm)}) | {esc(dsc)} |")
(outdir / "confusing-ui.md").write_text("\n".join(cbody) + "\n", encoding="utf-8")

# 목차
idx = ["# UI 패턴 목차", "", f"주제 {len(TOPICS)}개 · 패턴 {total}개 + 헷갈리는 UI {len(comps)}쌍. 패턴 이름 · 한 줄 설명 · 우리 부품만 모았다 — 자세한 것(쓸 때 · 쓰지 말 때 · 접근성 · 대신 쓸 것)은 주제 파일에서 패턴 이름으로 찾는다.", ""]
for cid, label, desc, ps in index:
    idx += [f"## {label} — `{cid}.md`", "", desc, ""]
    idx += [f"- {p['nameKo']} `{p['slug']}` — {p['summary']}" + (f" → **{OURS[p['slug']]}**" if p["slug"] in OURS else "") for p in ps]
    idx.append("")
idx += ["## 헷갈리는 UI — `confusing-ui.md`", "", "비슷한 두 UI 의 차이(토스트 / 스낵바, 필터 / 정렬, 닫기 / 뒤로 가기 등).", ""]
(outdir / "INDEX.md").write_text("\n".join(idx), encoding="utf-8")
print("topics", len(TOPICS), "patterns", total, "comparisons", len(comps))
missing = [s for s in list(OURS) + list(NOTE) if s not in by_slug]
print("우리 부품 대응", sum(1 for s in OURS if s in by_slug), "/", len(OURS), "없는 slug:", missing)
if missing:
    sys.exit(1)
