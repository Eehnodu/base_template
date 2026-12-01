---
paths:
  - "frontend/**"
---

# 공통 컴포넌트

새 UI를 만들 때 아래 컴포넌트가 있으면 반드시 쓴다. 같은 역할의 컴포넌트를 새로 만들지 않는다. 어떤 UI 를 쓸지 고를 때는 `/ui-patterns`(패턴마다 쓸 때 · 쓰지 말 때 · 접근성과 아래 컴포넌트 이름이 붙어 있다)를 본다 — 사전과 다르면 이 규칙들이 앞선다.

## 위치 — admin / client 두 벌

공통 컴포넌트는 `component/admin/ui/`와 `component/client/ui/`에 따로 있다. 이름과 props는 같지만 **스타일이 다르다.** 만드는 화면 쪽 것을 쓴다.

| | admin/ui | client/ui |
| - | -------- | --------- |
| 상태 | 실제로 쓰이고 관리되는 기준본 | 아직 어느 화면에서도 쓰지 않음 |
| Button `main` | `bg-main` (버튼 토큰) | `bg-primary` (브랜드 색) |
| 선택된 항목 | `bg-sub1 text-white` | `bg-primary text-text-inverse` |

두 벌 모두 토큰 기반이라 다크모드에 대응한다. client/ui를 처음 쓰는 화면에서는 한 번 띄워 보고 어색한 곳이 있으면 admin/ui를 기준으로 맞춘다.

아래 import 경로는 admin 기준이다. client 화면이면 `admin`을 `client`로 바꾼다.

## Feedback — `ui/feedback/`

| 컴포넌트 | 주요 props | 주의 |
| -------- | ---------- | ---- |
| `Alert` | `type`("info" \| "success" \| "warning" \| "error"), `variant`("banner" 기본 \| "callout"), `size`("sm" \| "md" \| "lg"), `title`, `description`, `children`, `action`, `closable`, `onClose` | 풀릴 때까지 남는 상태(연동 끊김 · 점검 예정)는 banner, 글 안 참고 상자는 callout. 방금 한 동작의 결과는 Toast |
| `Modal` | `open`, `onClose`(필수), `title`(필수), `description`(ReactNode), `size`, `buttonCount`(0 \| 1 \| 2, 기본 2), `primaryText`(기본 "확인"), `onPrimary`, `secondaryText`(기본 "취소"), `onSecondary`, `primaryVariant`, `primaryDisabled`, `primaryFull`, `icon`, `closeOnOverlay` | ESC · 버튼에서 `onClose`를 부른다. 포커스를 창 안에 가두고 닫으면 연 자리로 돌려준다(`useOverlay`). body 에 띄워(z-50) Drawer · FormModal 위에 보인다(겹침 단계는 `design.md` 2절). 짧은 확인 · 결정만 — 긴 편집은 `Drawer` |
| `FormModal` | `open`, `onClose`, `title`, `description`, `headerType`("center" \| "left" \| "none", 기본 "center"), `footerType`(0 \| 1 \| 2, 기본 2), `footerAlign`, `primaryText`, `onPrimary`, `primaryDisabled`, `secondaryText`, `onSecondary`, `footerLeft`, `size`, `closeOnOverlay`, `showCloseIcon`, `children` | `onPrimary`는 모달을 닫지 않는다. 저장이 끝나면 직접 닫는다. |
| `Toast` | `open`, `onClose`, `type`, `title`, `description`, `duration`(ms, 기본 5000, 0이면 자동으로 닫히지 않음), `closable` | 화면 상단 중앙에 고정. 전역 큐가 없으니 화면마다 `useState`로 연다. 마우스 · 포커스가 있는 동안은 닫히지 않는다. 알림 자리(role status · alert)는 늘 그려 둔다 |
| `ErrorState` | `title`(기본 "불러오지 못했습니다"), `description`, `error`(useGet의 error — ApiError면 서버 문구를 보여 줌), `onRetry`(보통 `refetch`) | 조회 실패 시 그 영역 자리에. 저장 실패는 Toast |
| `EmptyState` | `title`(필수), `description`, `icon`, `action`(예: 등록 버튼) | 조회 성공 + 데이터 없음. 표는 Table 자체 빈 상태 사용 |
| `ErrorSummary` | `errors`({ id, label, message }[]), `submitCount`, `title` | 긴 입력 양식의 제출 실패 — 양식 위 오류 목록, 누르면 그 칸(`InputBox id`)으로. 나타나면 포커스가 온다 |
| `ProgressBar` | `value`, `max`(기본 100), `label`(필수), `showValue`, `tone`("main" \| "success" \| "error") | 전체 양을 아는 3초 이상 작업(올리기 · 처리 건수). 다 차면 '완료'를 읽어 준다 |
| `useUnsavedChanges` | `useUnsavedChanges(dirty, description?)` → `{ guard, dialog, asking }` | 저장 안 한 변경이 있으면 화면 안 링크 · `guard`로 감싼 단추에서 Modal 로 묻는다. 창 닫기 · 새로고침은 브라우저가 묻는다. 브라우저 뒤로 가기 단추는 막지 못한다. `{leave.dialog}` 를 화면에 둔다 |

## Overlay — `ui/overlay/`

뒤 화면 위에 띄우는 것. 패널 자리 잡기 · 바깥 누르면 닫기는 `hooks/common/useFloating`, 포커스 가두기 · Esc · 겹침은 `hooks/common/useOverlay` 가 맡는다.

| 컴포넌트 | 주요 props | 주의 |
| -------- | ---------- | ---- |
| `Tooltip` | `content`, `children`(요소 하나) | 아이콘 단추 · 용어의 짧은 설명. 마우스 0.3초 · 포커스는 바로, Esc 로 닫힘. 이름이 아니라 설명(aria-describedby)이라 아이콘 단추에는 `aria-label` 을 따로 준다. 꼭 알아야 할 정보 · 단추를 넣지 않는다 |
| `Popover` | `trigger`, `title`(필수), `children`(함수면 닫기 함수를 받음), `align`, `width` | 단추 옆 작은 패널(설명 · 링크 · 간단한 설정). 모달이 아니다 |
| `DropdownMenu` | `items`(`MenuItem[]` — { label, onSelect, icon, danger, disabled } 또는 "divider"), `label`, `trigger`, `align` | 동작 목록. `trigger` 가 없으면 '…' 단추 — 표 줄 '더 보기'에 그대로 쓴다(줄 클릭으로 번지지 않음). `label` 에 대상을 넣는다("공지 3 더 보기") |
| `Drawer` | `open`, `onClose`, `title`, `children`, `footer`, `width`(기본 480), `busy` | 목록을 둔 채 오른쪽에서 여는 상세 · 편집 패널. Modal 과 같은 포커스 · Esc 동작, `busy` 면 닫히지 않음 |

모달 · 토스트는 화면에서 `useState(false)`로 열고 닫는다. 상황별 사용법은 `conventions.md`의 "에러 처리"를 따른다.

```tsx
import Modal from "@/component/admin/ui/feedback/modal";

const [deleteOpen, setDeleteOpen] = useState(false);

<Modal
  open={deleteOpen}
  onClose={() => setDeleteOpen(false)}
  title="삭제할까요?"
  description="삭제한 항목은 되돌릴 수 없습니다."
  primaryText="삭제"
  primaryVariant="danger"
  onPrimary={handleDelete}
  onSecondary={() => setDeleteOpen(false)}
/>;
```

## Form — `ui/form/`

`onChange`는 이벤트가 아니라 값을 넘긴다.

| 컴포넌트 | 주요 props | 주의 |
| -------- | ---------- | ---- |
| `Button` | `variant`("main" \| "sub1" \| "sub2" \| "danger"), `size`, `leftIcon`, `rightIcon`, `full` + 기본 button 속성 | |
| `InputBox` | `value`, `onChange(value)`, `type`, `placeholder`, `size`, `disabled`, `error`, `errorMessage`, `success`, `leftIcon`, `rightIcon`, `onLeftIconClick`, `onRightIconClick`, `leftIconLabel`, `rightIconLabel`, `full`(기본 true), `width`, `onBlur`, `className`, `id`, `name`, `autoComplete`, `inputMode`, `required`, `aria-label`, `aria-labelledby`, `aria-describedby` | `error`이면 `rightIcon` 자리에 경고 아이콘이 대신 나온다. 오류 문구는 칸에 저절로 이어진다(aria-describedby · aria-invalid). 아이콘에 클릭 처리를 주면 키보드로도 눌리고 `…IconLabel` 이 이름이 된다 |
| `SelectBox` | `value`, `onChange(value)`, `options`({ label, value }[]), `placeholder`, `size`, `position`("top" \| "bottom"), `disabled`, `listMaxHeight`, `id`, `aria-label`, `aria-labelledby` | Esc 로 닫힌다 |
| `ComboBox` | `value`, `onChange(value)`, `options`(string[]), `placeholder`, `disabled`, `id`, `aria-label` | 입력하면서 고르는 선택창 |
| `MultiSelect` | `value`(string[]), `onChange`, `options`({ label, value }[]), `placeholder`, `chips`(기본 true), `disabled`, `error`, `id`, `className`, `aria-label` · `aria-labelledby` · `aria-describedby` | 보기 5개 이상에서 여러 개 고르기. 4개 이하면 `Checkbox` 를 펼쳐 둔다. 거르기 줄처럼 높이가 늘면 안 되는 곳은 `chips={false}` |
| `SearchField` | `value`, `onChange`, `onSearch`, `placeholder`, `shortcut`(`/` 키), `disabled`, `id`, `className`(폭), `aria-label`(기본 "검색") | 지우기 단추 · Enter 검색 · Esc 지우기. 한글 조합 중 Enter 는 무시 |
| `TextareaBox` | `value`, `onChange(value)`, `rows`, `placeholder`, `size`, `disabled`, `error`, `success` | |
| `Checkbox` | `label`, `checked`, `onChange(checked)`, `size`, `disabled`, `indeterminate`, `aria-label`, `id` | |
| `RadioButton` | `name`, `label`, `value`, `checked`, `onChange(value)`, `size`, `disabled` | |
| `Toggle` | `checked`, `defaultChecked`, `onChange(checked)`, `size`, `disabled`, `aria-label` · `aria-labelledby` · `aria-describedby`, `id` | 누르면 바로 반영되는 설정에만(role=switch). 글 없는 스위치는 이름을 꼭 준다. '저장'을 눌러야 반영되는 폼 안의 켜고 끄기는 `Checkbox` |
| `Calendar` | `value`({ start: Date \| null, end: Date \| null }), `onChange`, `position`("top" \| "bottom" \| "left" \| "right"), `size`, `showIcon`, `disabled`, `aria-label`(기본 "기간") | `onChange`는 "확인"을 눌렀을 때만 호출된다. "취소"는 `{ start: null, end: null }`로 호출된다. 타입 `RangeValue`는 `calendar.tsx`에서 export한다. Esc · 바깥 누르기로 닫힌다 |
| `DateRangePicker` | `value`(`RangeValue`), `onChange`, `presets`(`RangePreset[]`, 기본 오늘 · 최근 7일 · 최근 30일 · 이번 달 · 지난 달, `[]` 면 없음), `label`, `disabled` | `Calendar` + 빠른 기간 칩. 목록 거르기 줄의 기간 |
| `FileUpload` | `onFiles(files)`, `accept`, `maxSize`(바이트), `multiple`, `disabled`, `label`, `hint` | 끌어 놓기 · 눌러서 고르기. 형식 · 크기가 맞지 않는 파일은 이유를 알리고 넘기지 않는다 |
| `UploadQueue` | `items`, `onRetry(id)`, `onRemove(id)` | 상태는 `hooks/common/useUploadQueue(upload)` → `{ items, add, retry, remove }`. 실패한 줄만 다시, 빼면 올리기를 멈춘다(`signal`) |

파일 크기 글 · 형식 검사는 `utils/format/file.ts` 의 `formatFileSize` · `acceptsFile`.

```tsx
import Button from "@/component/admin/ui/form/button";
import InputBox from "@/component/admin/ui/form/inputbox";

<InputBox value={name} onChange={setName} placeholder="이름" error={!!err} errorMessage={err} />
<Button variant="main" size="md" leftIcon={<Plus />} onClick={handleAdd}>추가</Button>
```

## Data Display

| 컴포넌트 | 파일 | 주요 props | 주의 |
| -------- | ---- | ---------- | ---- |
| `Table` | `ui/table/table.tsx` | `columns`({ key, header(ReactNode), width?, align?, render?, icon? }[]), `data`(`TableRow[]`), `size`, `striped`, `onRowClick`, `rowCount`, `caption`, `isSelected` | 데이터가 없으면 "데이터가 없습니다."를 보여 준다. `rowCount`만큼 빈 행을 채운다. `onRowClick` 이 있으면 줄이 Tab 으로 가고 Enter 로 열린다. 줄 안 단추 · 링크 · 입력 · 체크를 누르면 줄을 열지 않는다. `caption` 은 읽기 프로그램용 표 이름 |
| `useBulkSelection` | `ui/table/useBulkSelection.tsx` | `useBulkSelection(rows, rowKey, rowLabel?)` → `{ column, count, selected, all, some, isSelected, toggle, toggleAll, clear }` | Table 앞에 `column`(체크 열, 머리 칸 '모두 선택')을 붙인다: `columns={[sel.column, ...columns]}` · `isSelected={sel.isSelected}`. 상태만 필요하면 `hooks/common/useBulkSelection` |
| `BulkBar` | `ui/table/bulkBar.tsx` | `count`, `onClear`, `children`(일괄 작업 단추), `label` | 표 위 'N건 선택' 줄. 고른 것이 있을 때만 단추가 보이고, 줄 높이는 미리 잡아 둔다 |
| `Pagination` | `ui/pagination.tsx` | `page`, `total`, `onChange(page)`, `pageSize`, `visibleCount`, `size`, `variant`("overlay" \| "flow") | 기본 `"overlay"`는 부모 하단에 absolute로 뜬다. 부모에 `relative`가 없으면 `variant="flow"`를 쓴다. `total`이 0이면 아무것도 그리지 않는다. |
| `DescriptionList` | `ui/display/descriptionList.tsx` | `items`({ label, value }[]), `columns`(1 \| 2) | 상세 화면의 '항목명 · 값' 짝. 값이 비면 '—'. 여러 항목을 견줄 때는 Table |
| `Disclosure` | `ui/display/disclosure.tsx` | `title`, `children`, `defaultOpen`, `open`, `onOpenChange`, `level`(2 \| 3 \| 4) | 접기 · 펼치기 하나(고급 설정 등). 접힌 내용은 지우지 않고 숨긴다 |
| `Accordion` | `ui/display/accordion.tsx` | `items`({ id, title, content }[]), `multiple`, `defaultOpen`, `level` | 같은 종류 접기 여러 개(자주 묻는 질문). 기본은 하나만 펼친다 |

## Navigation — `ui/navigation/`

| 컴포넌트 | 주요 props | 주의 |
| -------- | ---------- | ---- |
| `Breadcrumb` | `items`({ label, to? }[]), `label` | 3단계 이상 깊은 화면의 경로. 마지막은 지금 화면(aria-current="page") |
| `Stepper` | `steps`(string[]), `current`(0부터), `label` | 순서가 정해진 3 ~ 5단계 흐름. 끝낸 단계는 체크 + '(완료)' |

```tsx
import Table from "@/component/admin/ui/table/table";

<Table
  columns={[
    { key: "name", header: "이름", width: "150px" },
    { key: "status", header: "상태", render: (row) => <StatusBadge status={row.status} /> },
  ]}
  data={rows}
  striped
  onRowClick={(row) => navigate(`/admin/user/${row.id}`)}
/>;
```

## 2026-12-02 2차로 더한 것

쓰는 법 · props 는 각 파일 머리 주석에 있다. 괄호는 UI 패턴 사전 slug. 모양 값(높이 · 테두리 · 포커스 링)은 `ui/styles.ts` 를 같이 쓴다.

| 컴포넌트 | 파일 | 언제 쓰나 |
| -------- | ---- | --------- |
| `RadioGroup` | `ui/form/radioGroup.tsx` | 보기 2 ~ 5개 중 하나, 모두 보여야 고르기 쉬울 때. `variant="card"` 는 설명 붙은 큰 고르기. 낱개 `RadioButton` 대신 묶음은 이것 (`radio-group`) |
| `NumberStepper` | `ui/form/numberStepper.tsx` | 수량처럼 작은 정수를 − · + 로. 0 을 받고 정수만, 끝값에 닿으면 이유를 칸 아래 글로 (`number-stepper`) |
| `PasswordField` | `ui/form/passwordField.tsx` | 보기 · 숨기기 단추, 규칙 목록(충족 표시). 붙여넣기를 막지 않는다 (`password-field`) |
| `OtpInput` | `ui/form/otpInput.tsx` | 문자 · 메일 인증번호 한 칸 한 자리. 붙여넣기 · 자동 채우기는 첫 칸부터, 한 칸을 고쳐도 다시 완료를 알린다 (`otp-input`) |
| `MaskedInput` | `ui/form/maskedInput.tsx` | 전화 · 사업자번호 · 카드 — 보이는 글은 구분자 포함, 값은 숫자만. 헬퍼는 `utils/format/mask.ts` (`input-mask`) |
| `TagInput` | `ui/form/tagInput.tsx` | 짧은 낱말 여러 개(태그 · 받는 사람). Enter · 쉼표로 더하기, 한글 조합 중 Enter 는 무시 (`tag-input`) |
| `RepeatableFields` | `ui/form/repeatableFields.tsx` | 같은 칸 묶음을 여러 줄(품목 · 연락처). 더하면 새 줄 첫 칸, 지우면 이은 줄로 포커스 (`repeatable-fields`) |
| `InlineEdit` | `ui/form/inlineEdit.tsx` | 상세 화면 값 하나를 그 자리에서 고치기. 저장이 실패하면 칸을 남기고 포커스를 칸으로 (`inline-edit`) |
| `useMultiStepForm` | `hooks/common/useMultiStepForm.ts` | 3 ~ 5단계 양식 상태 — 단계 사이 값 유지, 단계 검사, 단계 제목 포커스. `Stepper` 와 함께 (`multi-step-form`) |
| `Slider` · `RangeSlider` | `ui/form/slider.tsx` · `rangeSlider.tsx` | 범위 안 값 하나 / 최솟값 ~ 최댓값 (`slider` · `range-slider`) |
| `FilterChips` | `ui/form/filterChips.tsx` | 목록 위 거르기 칩(눌림 단추), 결과 건수 읽어 주기. 보기가 8개 넘으면 `MultiSelect` (`filter-chip`) |
| `TimePicker` · `MonthPicker` | `ui/form/timePicker.tsx` · `monthPicker.tsx` | 시 · 분 고르기(SelectBox 둘) / 달 고르기(정산 월) (`time-picker` · `month-picker`) |
| `IconButton` · `CopyButton` · `SplitButton` · `ToggleButton` · `Toolbar` | `ui/form/` | 아이콘만 있는 단추(이름 필수 · 툴팁) / 클립보드 복사 / 주 동작 + 다른 동작 메뉴 / 눌림 상태 단추 / 단추 묶음(←→ 이동) (`icon-button` · `copy-button` · `split-button` · `toggle-button`) |
| `ScheduleCalendar` | `ui/display/scheduleCalendar.tsx` | 월 일정 달력(날짜마다 일정). 기간 입력은 `Calendar` · `DateRangePicker` (`calendar`) |
| `Timeline` · `SortableList` · `TreeView` · `ReadMore` | `ui/display/` | 일이 일어난 차례 / 순서 바꾸기(끌기 + 위 · 아래 단추) / 접고 펴는 나무 목록 / 긴 글 접기 (`timeline` · `sortable-list` · `tree-view` · `read-more`) |
| `StatusDot` · `UnreadIndicator` · `Avatar` · `AvatarGroup` · `PasswordStrengthMeter` · `Highlight` | `ui/display/` | 점 + 낱말 상태 / 안 읽음 표시 / 사람 머리글 · 여럿 / 비밀번호 강도(안내용, 규칙은 서버) / 검색어 강조 (`status-dot` · `unread-indicator` · `avatar` · `password-strength-meter` · `search-term-highlight`) |
| `Spinner` · `LoadingOverlay` · `TopLoadingBar` | `ui/feedback/` | 작은 도는 표시 — 알림 자리는 늘 있고 `show={useDelayedFlag(isLoading)}` 로 켠다 / 한 영역만 막는 가림막(끝나면 포커스를 돌려준다) / 화면 이동 진행 줄 (`spinner` · `loading-overlay` · `top-loading-bar`) |
| `AutosaveIndicator` | `ui/feedback/autosaveIndicator.tsx` | 자동 저장 화면의 '저장 중 · 저장됨 · 저장 실패' 글 + 다시 시도 (`autosave-indicator`) |
| `SessionTimeoutModal` | `ui/feedback/sessionTimeoutModal.tsx` | 시간 제한 로그아웃 1 ~ 2분 전 '로그인 유지'(alertdialog). 만료를 내부 상태로 붙잡고, 만료 뒤에는 갱신을 멈춘다 (`session-timeout`) |
| `OfflineBanner` · `useOnlineStatus` | `ui/feedback/offlineBanner.tsx` · `hooks/common/useOnlineStatus.ts` | 연결이 끊긴 동안 본문 위 배너, 입력값은 그대로 (`offline-state`) |
| `SplitView` · `StickyActionBar` · `BackToTop` · `SettingsList` | `ui/page/` | 목록 + 상세 두 칸(좁으면 한 칸씩) / 아래 고정 단추 줄 / 맨 위로(스크롤 요소를 저절로 찾는다 — 가까운 스크롤 조상 → admin 본문 `[data-scroll-root]` → 창, 아래 고정 줄을 비켜 선다) / 설정 목록(켜고 끄기 · 이동) (`split-view` · `sticky-action-bar` · `back-to-top` · `settings-list`) |
| `Tabs` · `TabPanel` | `ui/navigation/tabs.tsx` · `tabPanel.tsx` | 같은 화면 안 내용 묶음 바꾸기. `overflow="menu"` 면 넘치는 탭을 '더 보기' 목록으로 (`tabs` · `overflow-tabs`) |

기존 컴포넌트에 더한 것: `Button` 의 `loading`(폭 그대로 · 가운데 스피너 · 접근 이름 유지) · `ref`, `Tooltip` 의 `describe` · `disabled`, `Modal` 의 `alert`(role=alertdialog) · `primaryLoading`(두 단추 · 오버레이 · Esc 모두 막힘) · `primaryRef`, `Toast` 의 `progress` · `onCancel`(진행 알림 — 끝날 때까지 안 닫힘, 25% 마디와 끝에서만 읽힘), `DropdownMenu` 항목 `current`(aria-current + 체크). 헬퍼: `utils/format/` 의 `mask.ts` · `password.ts` · `text.ts`(escapeRegExp · initials) · `ymd.ts`(pad2 · toYmd · fromYmd · thisMonth) · `josa.ts`(josa · pickJosa).

## 로딩 상태

언제 무엇을 쓸지(대기 시간별 기준 · 깜빡임 · 타임아웃)는 `loading.md`. 여기는 컴포넌트 위치만 적는다.

| 상황 | 쓸 것 |
| ---- | ----- |
| 첫 조회(`isLoading`) | `PageSkeleton` 또는 `Skeleton`. 화면 구조가 먼저 보여서 데이터가 와도 레이아웃이 튀지 않는다. |
| 저장 · 삭제처럼 조작을 막아야 하는 대기 | `Loading` 오버레이 |

| 컴포넌트 | 파일 | props |
| -------- | ---- | ----- |
| `PageSkeleton` | `ui/pageSkeleton.tsx` | `variant`("table" \| "form" \| "cards"), `rows` |
| `Skeleton` | `ui/skeleton.tsx` | `className` — 크기를 지정한 회색 블록(기본 `variant="block"`). `variant="line"` + `lines` 은 글 줄, `variant="table"` + `columns` · `rows` · `size` 는 Table 과 같은 머리 · 줄 높이 · 열 폭(같은 `columns` 를 그대로 넘긴다). `label` 이면 role=status 로 읽어 준다(table 은 기본 "불러오는 중") |
| `Loading` | `layout/loading.tsx` | 없음 |

```tsx
import PageSkeleton from "@/component/admin/ui/pageSkeleton";

if (isLoading) return <PageSkeleton variant="table" />;
```

화면 전용 골격이 필요하면 `Skeleton` 블록을 실제 컴포넌트와 같은 크기 · 간격으로 조립해 `xxxSkeleton.tsx`로 둔다. 색과 반짝임은 `index.css`의 `.skeleton`과 `skeleton-base`, `skeleton-shine` 토큰이 맡는다.

## 포맷 헬퍼 — `src/utils/format/`

날짜 · 숫자 · 시간 표시는 직접 만들지 말고 이것을 쓴다.

| 파일 | 함수 |
| ---- | ---- |
| `date.ts` | `formatYear`, `formatYearMonth(dt, sep)`, `formatDate(dt, "-" \| ".")`, `formatDateTime`, `formatDateTimeWithSeconds`, `formatClock` — 잘못된 날짜를 넣으면 throw한다 |
| `number.ts` | `formatCurrencyKRW` · `USD`, `formatNumberKRW` · `USD`, `formatNumberPointEN` · `KR`, `formatFixed`, `formatLatencyMs` |
| `time.ts` (인자는 초) | `formatTimeFull`, `formatTimeShort`, `formatTimeKorean`, `formatTimeEnglish`, `formatTimeAuto` |
