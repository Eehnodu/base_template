# UI 패턴 목차

주제 25개 · 패턴 301개 + 헷갈리는 UI 55쌍. 패턴 이름 · 한 줄 설명 · 우리 부품만 모았다 — 자세한 것(쓸 때 · 쓰지 말 때 · 접근성 · 대신 쓸 것)은 주제 파일에서 패턴 이름으로 찾는다.

## 오버레이 — `overlay.md`

지금 화면 위에 잠깐 띄우는 창과 말풍선

- 얼럿 다이얼로그 `alert-dialog` — 응답이 필요한 긴급한 알림 창 → **Modal**
- 바텀시트 `bottom-sheet` — 화면 아래에서 올라오는 작업 패널
- 커맨드 팔레트 `command-palette` — ⌘K로 열어 검색해서 실행하는 명령 창
- 확인 다이얼로그 `confirmation-dialog` — 작업을 계속할지 한 번 더 묻는 창 → **Modal(primaryVariant="danger")**
- 컨텍스트 메뉴 `context-menu` — 항목을 우클릭하거나 길게 눌러 여는 메뉴
- 드로어 `drawer` — 화면 가장자리에서 밀려 나오는 작업 패널 → **Drawer**
- 드롭다운 메뉴 `dropdown-menu` — 버튼을 누르면 펼쳐지는 동작 목록 → **DropdownMenu**
- 호버 카드 `hover-card` — 링크에 올리면 뜨는 미리보기 카드
- 단축키 안내 모달 `keyboard-shortcuts-modal` — ? 키나 버튼으로 앱의 키보드 단축키 목록을 한눈에 보여 주는 안내 모달
- 모달 다이얼로그 `modal-dialog` — 화면을 잠시 멈추고 중요한 결정을 받는 창 → **Modal · FormModal**
- 팝오버 `popover` — 버튼 옆에 떠서 부가 정보나 간단한 조작을 담는 패널 → **Popover**
- 툴팁 `tooltip` — 마우스를 올리거나 포커스하면 나타나는 짧은 설명 → **Tooltip**

## 화면 배치 — `layout.md`

화면을 나누고 고정하는 방법

- 벤토 그리드 `bento-grid` — 크기가 다른 칸을 맞춰 채우기
- 카드 그리드 `card-grid` — 반복되는 카드를 일정한 격자로 배치
- 대시보드 레이아웃 `dashboard-layout` — 지표 카드와 차트를 읽는 순서대로 배치
- F 패턴 `f-pattern` — 글이 많은 화면에서 위쪽 두 줄과 왼쪽 축을 따라 핵심 키워드를 배치
- 고정 헤더 `fixed-header` — 처음부터 끝까지 화면 맨 위에 항상 고정되는 헤더
- 풀블리드 `full-bleed` — 이미지나 배경을 화면 가장자리까지 확장
- 히어로 섹션 `hero-section` — 화면 첫 영역에 핵심 제목과 주요 행동 배치
- 하이브리드 헤더 `hybrid-header` — 아래로 스크롤할 때 숨기고 위로 올리면 다시 나타나는 헤더
- 매거진 레이아웃 `magazine-layout` — 대표 콘텐츠와 보조 콘텐츠를 크기와 위치로 구분
- 크기 조절 패널 `resizable-split-pane` — 구분선을 끌거나 방향키로 두 패널의 너비 비율을 직접 조절하는 분할 레이아웃
- 반응형 그리드 `responsive-grid` — 폭에 따라 열 수가 바뀌는 격자
- 안전 영역 `safe-area` — 노치와 홈 바를 피하는 여백
- 사이드바 레이아웃 `sidebar-layout` — 메뉴와 본문 두 단 → **admin 레이아웃(layout/sideBar)**
- 분할 보기 `split-view` — 목록과 상세를 나란히 → **SplitView**
- 하단 고정 버튼 `sticky-action-bar` — 모바일에서 늘 보이는 주요 버튼 → **StickyActionBar**
- 스티키 헤더 `sticky-header` — 원래 자리에 있다가 상단에 닿는 순간부터 붙는 헤더
- Z 패턴 `z-pattern` — 단순한 화면에서 시선이 좌우로 이어지도록 정보 배치

## 이동 구조 — `navigation.md`

지금 위치를 보여 주고 다른 화면으로 잇는 길

- 뒤로 가기 `back-navigation` — 이전 위치로 돌아가고 목록의 스크롤 위치를 복원
- 맨 위로 `back-to-top` — 긴 페이지에서 처음으로 돌아가기 → **BackToTop**
- 하단 탭 바 `bottom-tab-bar` — 모바일 주요 화면 전환
- 브레드크럼 `breadcrumb` — 지금 페이지가 어느 경로 아래에 있는지 보여주는 링크 묶음 → **Breadcrumb**
- 계층 뒤로 가기 `hierarchy-back` — 진입 경로와 무관하게 현재 화면의 상위 계층으로 이동
- 히스토리 뒤로 가기 `history-back` — 방문한 순서대로 직전 화면으로 돌아가기
- 가로 스크롤 `horizontal-scroll` — 넓은 콘텐츠를 좌우로 탐색
- 무한 스크롤 `infinite-scroll` — 끝에 닿으면 이어서 불러오기
- 재생 연동 스크립트 `interactive-transcript` — 재생 중인 문장을 강조하고 문장을 눌러 그 시점으로 이동
- 더 보기 버튼 `load-more` — 눌러서 이어 보기
- 메가 메뉴 `mega-menu` — 펼치면 여러 열이 나오는 메뉴
- 캔버스 미니맵 `minimap` — 넓은 캔버스의 전체 모습과 지금 보는 영역을 구석에 표시
- 햄버거 메뉴 `mobile-menu` — 작은 화면에서 접어 둔 메뉴
- 상단 내비게이션 `navbar` — 사이트 전체 메뉴
- 네비게이션 레일 `navigation-rail` — 태블릿·중간 화면 왼쪽에 얇게 고정해 주요 목적지를 전환하는 세로 아이콘 레일
- 페이지네이션 `pagination` — 긴 목록을 페이지 단위로 나누어 이동하는 번호 버튼 → **Pagination**
- 스크롤 그림자 `scroll-shadows` — 더 읽을 내용이 남은 쪽 가장자리에만 그림자 표시
- 사이드바 `sidebar-navigation` — 왼쪽에 고정된 메뉴 → **admin 레이아웃(layout/sideBar)**
- 건너뛰기 링크 `skip-link` — 키보드 사용자가 반복되는 상단 메뉴를 건너뛰고 본문으로 바로 이동하는 링크
- 스테퍼 `stepper` — 단계형 흐름에서 현재 단계와 완료한 단계 표시 → **Stepper**
- 목차 `table-of-contents` — 스크롤 위치를 따라가는 목차

## 콘텐츠 펼침 — `disclosure.md`

긴 내용을 나눠 두고 필요한 만큼만 펼치기

- 아코디언 `accordion` — 제목을 눌러 내용을 펼치고 접는 세로 목록 → **Accordion**
- 접히는 패널 `collapsible-panel` — 옆으로 접히는 보조 영역
- 디스클로저 `disclosure` — 한 덩어리만 펼치고 접기 → **Disclosure**
- 넘치는 탭 접기 `overflow-tabs` — 자리가 모자라면 뒤쪽 탭을 더 보기로 옮기기 → **Tabs(overflow="menu")**
- 더 보기 접기 `read-more` — 긴 글을 줄였다가 펼치기 → **ReadMore**
- 스크롤 탭 `scrollable-tabs` — 탭이 넘칠 때 가로로 넘기기 → **Tabs**
- 탭 `tabs` — 같은 화면 안에서 관련 콘텐츠를 나눠 전환하는 메뉴 → **Tabs · TabPanel**
- 트리 뷰 `tree-view` — 폴더처럼 중첩된 목록 → **TreeView**

## 목록과 표 — `list-table.md`

여러 항목을 나열하고 비교하는 화면

- CSV 열 매핑 `column-mapping` — 업로드한 파일의 열을 서비스 필드에 연결하고 첫 행으로 확인
- 데이터 테이블 `data-table` — 열 기준으로 데이터를 비교하고 정렬 → **Table**
- 정의 목록 `description-list` — 항목명과 값의 짝 → **DescriptionList**
- 변경 비교 뷰 `diff-viewer` — 이전 내용과 바뀐 내용을 삭제(-)·추가(+) 줄 단위로 대조해 보여 주는 뷰
- 채우기 핸들 `fill-handle` — 선택 범위 모서리를 끌어 이어지는 값을 채우기
- 그룹 목록 `grouped-list` — 머리말이 따라붙는 묶음 목록
- 칸반 보드 `kanban-board` — 상태별 열로 나눈 카드
- 리스트 `list` — 아이콘, 제목, 부가 정보가 있는 행
- 영역 드래그 선택 `marquee-selection` — 빈 곳에서 사각형을 끌어 그 안의 항목을 한 번에 선택
- 선택 테이블 `selectable-table` — 여러 행을 골라 한 번에 처리 → **useBulkSelection · BulkBar**
- 순서 바꾸기 목록 `sortable-list` — 끌어서 순서 바꾸기 → **SortableList**
- 타임라인 `timeline` — 시간순 기록 → **Timeline**
- 가상 스크롤 `virtualized-list` — 수천 개 항목을 가볍게 그리기
- 경유지 순서 편집 `waypoint-reorder` — 일정 목록의 순서를 바꾸면 지도 번호·경로·소요 시간이 함께 바뀜

## 카드와 갤러리 — `card-gallery.md`

이미지와 내용을 묶어 보여 주는 화면

- 전후 비교 `before-after-slider` — 가운데를 끌어 두 이미지 비교
- 카드 `card` — 이미지, 제목, 요약을 묶은 한 칸
- 캐러셀 `carousel` — 옆으로 넘기는 카드 묶음
- 이미지 갤러리 `image-gallery` — 썸네일 격자
- 이미지 핫스팟 `image-hotspots` — 이미지 위 표시를 눌러 그 부분의 설명 열기
- 라이트박스 `lightbox` — 이미지를 크게 띄워 넘겨 보기
- 메이슨리 `masonry-grid` — 높이가 다른 카드를 벽돌처럼
- 스토리 `stories` — 눌러 넘기는 전체 화면 콘텐츠

## 텍스트 입력 — `text-input.md`

글자와 숫자를 직접 입력받는 칸

- 플로팅 라벨 `floating-label` — 입력하면 위로 올라가는 라벨
- 서식 툴바 `formatting-toolbar` — 텍스트를 선택할 때 바로 위에 나타나 굵게·기울임·코드 서식을 적용하는 툴바
- 인라인 편집 `inline-edit` — 텍스트를 눌러 별도 화면 없이 그 자리에서 바로 수정하고 저장하는 입력 → **InlineEdit**
- 입력 마스크 `input-mask` — 전화번호, 카드번호 자동 하이픈 → **MaskedInput · formatMask**
- 단계형 폼 `multi-step-form` — 긴 폼을 여러 단계로 나누기 → **useMultiStepForm · Stepper**
- 숫자 입력 `number-stepper` — +/- 버튼으로 수량 조절 → **NumberStepper**
- 인증번호 입력 `otp-input` — 칸이 나뉜 코드 입력 → **OtpInput**
- 비밀번호 입력 `password-field` — 보기/숨기기와 규칙 확인 → **PasswordField**
- 반복 입력 그룹 `repeatable-fields` — 함께 입력하는 필드 묶음을 한 행씩 추가하고 지우기 → **RepeatableFields**
- 검색창 `search-field` — 지우기 버튼과 단축키가 있는 검색 입력 → **SearchField**
- 슬래시 명령 메뉴 `slash-command-menu` — 본문에서 /를 입력해 블록을 고르고, 입력한 글자는 명령으로 바꾸기
- 태그 입력 `tag-input` — 입력하면 칩으로 쌓이는 필드 → **TagInput**
- 텍스트 필드 `text-field` — 라벨, 안내, 오류, 필수 여부를 갖춘 기본 입력 → **InputBox**
- 텍스트 영역 `textarea` — 높이 자동 조절과 글자 수 표시 → **TextareaBox**

## 선택 컨트롤 — `selection.md`

켜고 끄거나 하나를 고르는 컨트롤

- 체크박스 `checkbox` — 여러 항목을 독립적으로 선택하고 부분 선택도 표시 → **Checkbox**
- 콤보박스 `combobox` — 입력하며 좁혀 고르는 자동완성 → **ComboBox**
- 필터 칩 `filter-chip` — 눌러서 켜고 끄는 필터 → **FilterChips**
- 리스트박스 `listbox` — 펼쳐진 목록에서 고르기
- 멀티 셀렉트 `multi-select` — 여러 개를 골라 칩으로 보여 주기 → **MultiSelect**
- 라디오 그룹 `radio-group` — 여러 개 중 하나 고르기 → **RadioGroup**
- 범위 슬라이더 `range-slider` — 최솟값과 최댓값 함께 고르기 → **RangeSlider**
- 세그먼트 컨트롤 `segmented-control` — 2~5개의 선택지 중 하나를 고르는 붙어 있는 버튼 묶음
- 셀렉트 `select` — 목록에서 하나 고르는 드롭다운 → **SelectBox**
- 슬라이더 `slider` — 끌어서 값 고르기 → **Slider**
- 스위치 `switch` — 누르는 즉시 켜지고 꺼지는 설정 버튼 → **Toggle**

## 특수 입력 — `special-input.md`

날짜 · 파일 · 색처럼 형식이 정해진 입력

- 캘린더 `calendar` — 월 단위 일정 보기 → **ScheduleCalendar**
- 색상 선택 `color-picker` — 팔레트나 스펙트럼에서 색 고르기
- 날짜 직접 입력 `date-input` — 정해진 형식으로 날짜를 입력하고 확인
- 날짜 선택 `date-picker` — 달력에서 하루 고르기 → **Calendar**
- 기간 선택 `date-range-picker` — 시작일과 종료일 고르기 → **DateRangePicker**
- 항공권 가격 달력 `fare-calendar` — 날짜마다 최저가를 보여 주어 고르기 전에 비교
- 파일 업로드 `file-upload` — 끌어다 놓는 업로드 영역 → **FileUpload**
- 이미지 자르기 `image-cropper` — 프로필 사진 영역 맞추기
- 월 선택 `month-picker` — 일자 없이 연도와 월만 선택 → **MonthPicker**
- 빠른 날짜 선택 칩 `quick-date-chips` — 오늘, 내일, 이번 주말처럼 자주 쓰는 날짜를 바로 선택 → **DateRangePicker**
- 반복 설정 `recurrence-picker` — 반복 주기와 요일, 종료 조건을 설정
- 좌석 선택기 `seat-map` — 배치도에서 빈 좌석을 골라 예매 내역에 바로 반영
- 서명 패드 `signature-pad` — 손으로 그리는 서명
- 연속 숙박 가능일 선택 `stay-availability` — 체크인 뒤에는 매진된 밤을 건너지 않는 체크아웃만 남기기
- 시간 선택 `time-picker` — 시와 분 고르기 → **TimePicker**
- 시간 슬롯 `time-slots` — 예약 가능한 시간대 중 하나를 선택
- 시간대 변환 시간 선택 `time-zone-converter` — 한 도시의 시간을 고르면 다른 도시의 날짜·시간을 함께 보여 주기
- 파일 업로드 대기열 `upload-queue` — 여러 파일의 업로드 진행을 줄마다 보여 주고 실패한 것만 다시 시도 → **useUploadQueue · UploadQueue**
- 휠 피커 `wheel-picker` — 세로 휠을 굴려 날짜나 시간을 선택

## 버튼과 상태 — `button.md`

누를 수 있는 것과 그 상태

- 버튼 `button` — 주요, 보조, 텍스트 버튼의 위계와 상태 → **Button**
- 복사 버튼 `copy-button` — 눌러서 복사하고 결과 표시 → **CopyButton**
- 비활성 버튼 `disabled-button` — 못 누르는 이유를 알려 주는 버튼 → **Button(disabled)**
- 플로팅 액션 버튼 `fab` — 화면 위에 떠 있는 주요 동작
- 길게 눌러 확인 `hold-to-confirm` — 실수 방지를 위해 꾹 누르기
- 아이콘 버튼 `icon-button` — 글자 없이 아이콘만 있는 버튼 → **IconButton**
- 로딩 버튼 `loading-button` — 누른 뒤 처리 중을 알리고 결과에 따라 성공, 실패로 전환 → **Button(disabled={isPending})**
- 분할 버튼 `split-button` — 기본 동작과 다른 선택지를 함께 → **SplitButton**
- 토글 버튼 `toggle-button` — 선택 여부를 누른 뒤에도 유지 → **ToggleButton**

## 알림과 피드백 — `feedback.md`

작업 결과와 오류를 알려 주는 메시지

- 배너 알림 `alert-banner` — 사용자가 닫기 전까지 남아 있는 페이지 상단 안내 → **Alert**
- 콜아웃 `callout` — 본문 속 참고·주의 상자 → **Alert(variant="callout")**
- 제출 완료 안내 `confirmation-message` — 폼을 보낸 뒤 다음 단계 안내
- 오류 요약 `error-summary` — 폼 위에 모은 오류 목록과 바로가기 → **ErrorSummary**
- 인라인 오류 `inline-validation` — 입력 필드 바로 아래에서 무엇이 잘못됐는지 알려주는 메시지 → **InputBox(error · errorMessage)**
- 알림 센터 `notification-center` — 쌓인 알림을 모아 보는 패널
- 진행 알림 `progress-toast` — 오래 걸리는 작업의 진행 알림 → **Toast(progress)**
- 푸시 알림 `push-notification` — 앱 밖에서도 소식을 전하는 시스템 알림
- 토스트 `toast` — 잠깐 나타났다 사라지는 처리 결과 메시지 → **Toast**
- 되돌리기 `undo` — 삭제 등 작업을 되돌리는 스낵바

## 로딩 — `loading.md`

기다리는 동안 보여 주는 상태

- 흐린 이미지 로딩 `blur-up-image` — 흐린 미리보기에서 선명해지는 이미지
- 지연 표시 로더 `delayed-spinner` — 짧은 대기에는 아예 안 뜨는 로더 → **useDelayedFlag**
- 로딩 오버레이 `loading-overlay` — 영역 전체를 막는 로딩 → **Loading · LoadingOverlay**
- 낙관적 업데이트 `optimistic-ui` — 응답 전에 결과부터 보여 주기
- 프로그레스 바 `progress-bar` — 완료할 양을 알 때 현재 진행률을 표시 → **ProgressBar**
- 원형 진행률 `progress-ring` — 공간이 좁을 때의 진행률
- 스켈레톤 `skeleton` — 실제 콘텐츠 모양의 회색 자리로 보여주는 로딩 상태 → **Skeleton · PageSkeleton**
- 스피너 `spinner` — 완료 시점을 알 수 없는 짧은 작업의 대기 상태 → **Spinner**
- 상단 로딩 바 `top-loading-bar` — 페이지를 이동할 때 화면 상단의 가는 막대로 로딩 상태 표시 → **TopLoadingBar**

## 인디케이터 — `indicator.md`

상태와 개수를 작게 알려 주는 표시

- 아바타 `avatar` — 사람을 나타내는 사진이나 이니셜 → **Avatar**
- 아바타 그룹 `avatar-group` — 겹쳐 보이는 여러 사람 → **AvatarGroup**
- 배지 `badge` — 새 알림 개수
- 새 기능 점 `feature-dot` — 새로 생긴 메뉴에 붙는 점
- 페이지 점 `page-indicator` — 캐러셀의 현재 위치 점
- 비밀번호 강도 표시 `password-strength-meter` — 입력한 비밀번호의 강도를 단계와 문구로 안내 → **PasswordStrengthMeter**
- 접속 상태 `presence` — 온라인, 자리 비움 표시
- 스크롤 진행 바 `scroll-progress` — 문서에서 읽은 위치를 위쪽 막대로 표시
- 상태 점 `status-dot` — 성공, 경고, 오류를 색 점으로 → **StatusDot**
- 태그 `tag` — 분류를 나타내는 작은 라벨
- 안 읽음 표시 `unread-indicator` — 새로 온 항목 표시 → **UnreadIndicator**

## 빈 화면과 오류 — `empty-error.md`

비었거나 실패했을 때의 화면

- 모두 완료 `all-caught-up` — 남은 할 일이나 새 알림이 없음을 안내
- 삭제 직후 빈 화면 `emptied-state` — 마지막 항목을 지운 뒤의 상태와 다음 행동
- 빈 화면 `empty-state` — 보여줄 내용이 없을 때 이유와 다음 행동을 안내하는 화면 → **EmptyState**
- 오류 화면 `error-state` — 콘텐츠를 불러오지 못했을 때 오류와 복구 방법을 안내하는 화면 → **ErrorState**
- 잠긴 콘텐츠 `locked-content` — 이용 조건과 해제 방법 안내
- 점검 중 `maintenance-page` — 서비스 점검 일정 안내
- 필터 결과 없음 `no-filter-results` — 적용한 필터를 보여 주고 완화를 제안하는 빈 결과 → **EmptyState**
- 검색 결과 없음 `no-results` — 조건을 바꾸도록 돕는 빈 결과 → **EmptyState**
- 찾을 수 없는 페이지 `not-found-page` — 주소가 틀렸을 때 돌아갈 길
- 오프라인 `offline-state` — 연결이 끊겼을 때의 안내 → **useOnlineStatus · OfflineBanner**
- 권한 없음 `permission-denied` — 볼 수 없는 이유와 요청 방법

## 위험한 동작과 되돌리기 — `risky-actions.md`

지우기 · 일괄 작업 · 충돌처럼 되돌리기 어려운 동작

- 자동 저장 표시 `autosave-indicator` — 저장 버튼 대신 저장 상태를 한 줄로 알려 주기 → **AutosaveIndicator**
- 일괄 작업 `bulk-actions` — 고른 개수를 보여 주며 여러 항목을 한 번에 처리 → **useBulkSelection · BulkBar**
- 동시 편집 충돌 해결 `edit-conflict` — 다른 사람이 먼저 저장했을 때 겹친 칸만 골라 합치기
- 휴지통 `trash` — 지운 항목을 정해진 기간 동안 되살릴 수 있는 곳
- 입력해서 확인 `type-to-confirm` — 지울 대상의 이름을 입력해야 켜지는 삭제 버튼
- 저장하지 않은 변경 경고 `unsaved-changes` — 바꾼 내용이 있을 때만 나가기 전에 묻기 → **useUnsavedChanges**
- 버전 기록 `version-history` — 예전 버전을 미리 보고 새 버전으로 되돌리기

## 떠남과 다시 옴 — `leave-return.md`

저장 안 한 변경 · 자동 로그아웃 · 이어 하기

- 휴면 계정 안내 `dormant-account` — 어느 계정이 언제 휴면됐고 무엇이 남았는지 알리는 안내
- 이어서 하기 안내 `resume-prompt` — 멈춘 곳과 진행률을 보여 주고 바로 이어 가게 하기
- 자동 로그아웃 안내 `session-timeout` — 남은 시간을 알리고 한 번에 연장하게 하는 경고 → **SessionTimeoutModal**
- 구독 해지 `subscription-cancellation` — 끝나는 날짜를 먼저 알리고 한 화면에서 끝내는 해지
- 업데이트 안내 `update-prompt` — 미룰 수 있는 업데이트와 꼭 해야 하는 업데이트를 나눠 알리기

## 검색과 탐색 — `search-discovery.md`

검색을 시작하고 결과를 좁히는 화면

- 최근 검색어 `recent-searches` — 전에 쓴 검색어를 다시 실행하거나 삭제
- 조건 빌더 `rule-builder` — 조건을 더하고 모두 충족·하나 이상 충족을 바꿔 대상을 정의
- 검색 결과 필터 `search-filters` — 조건으로 결과를 좁히고 적용한 조건을 요약
- 검색 범위 탭 `search-scope-tabs` — 전체·상품·브랜드로 검색 범위 전환
- 검색 결과 정렬 `search-sort` — 추천순·가격순으로 결과 순서 바꾸기
- 검색어 추천 `search-suggestions` — 입력 중인 검색어를 완성해 제안
- 검색어 강조 `search-term-highlight` — 결과 문구에서 검색어와 맞는 부분 표시 → **Highlight**
- 이 지역 다시 검색 `search-this-area` — 지도를 옮겨도 결과는 유지하고 버튼을 눌러 새 영역으로 교체
- 인기 검색어 `trending-searches` — 집계 기간과 함께 많이 찾는 검색어

## 데이터 시각화 — `data-viz.md`

숫자의 차이 · 변화 · 구성비를 보여 주는 화면 (공용 차트 부품은 없다 — 고를 때 판단용)

- 영역 그래프 `area-chart` — 시간에 따른 양을 선 아래 면적으로 표시
- 막대 그래프 `bar-chart` — 범주별 크기를 길이로 비교
- 상자 그림 `box-plot` — 중앙값, 가운데 50%, 범위로 분포 요약
- 버블 차트 `bubble-chart` — 위치와 원 크기로 세 값을 비교
- 불릿 차트 `bullet-chart` — 한 지표를 목표선과 평가 구간에 견줘 표시
- 달력 히트맵 `calendar-heatmap` — 날짜별 값을 달력 칸의 농도로 표시
- 캔들스틱 차트 `candlestick-chart` — 하루의 시가·고가·저가·종가를 봉 하나로 그리기
- 차트 구간 선택 `chart-brushing` — 차트를 드래그해 고른 구간으로 연결된 목록 좁히기
- 단계 구분도 `choropleth-map` — 지역마다 값을 몇 단계 색으로 칠해 비교하기
- 세로 막대 그래프 `column-chart` — 순서 있는 범주를 세로 막대 높이로 비교
- 도넛 차트 `donut-chart` — 전체를 이루는 항목의 비중
- 간트 차트 `gantt-chart` — 작업 기간을 막대로 그리고, 한 작업이 늘면 이어진 작업도 함께 밀기
- 게이지 `gauge` — 범위 안의 현재 값과 목표 표시
- 히트맵 `heatmap` — 격자의 색 농도로 값의 분포 표시
- 히스토그램 `histogram` — 값을 같은 구간으로 나눠 분포의 모양 표시
- KPI 카드 `kpi-card` — 핵심 지표와 비교 기간의 증감
- 선 그래프 `line-chart` — 순서 있는 축에서 값의 변화 추적
- 파이 차트 `pie-chart` — 전체를 이루는 몇 개 항목의 비중
- 극좌표 차트 `polar-area-chart` — 반복되는 값을 같은 각도의 조각 길이로 표시
- 방사형 차트 `radar-chart` — 여러 항목을 원 둘레에 놓아 강약 비교
- 산점도 `scatter-plot` — 두 값의 관계와 동떨어진 점
- 기울기 차트 `slope-chart` — 두 시점 사이의 증감과 순위 변화
- 스파크라인 `sparkline` — 카드나 표 안의 작은 추세선
- 누적 막대 그래프 `stacked-bar-chart` — 막대 안에서 전체와 구성을 함께 비교
- 트리맵 `treemap` — 전체를 사각형 면적으로 나눠 크기 비교
- 벤 다이어그램 `venn-diagram` — 두세 집합이 겹치는 부분과 각 영역의 수
- 와플 차트 `waffle-chart` — 100칸 격자로 비율을 개수처럼 표시
- 폭포 차트 `waterfall-chart` — 늘고 준 항목을 차례로 쌓아 결과까지 표시

## 가입과 로그인 — `auth.md`

가입 · 로그인 · 비밀번호 · 인증

- 회원 탈퇴 `account-deletion` — 잃는 것을 보여 주고 입력해서 확인하는 탈퇴
- 로그인 기기 관리 `active-sessions` — 계정에 로그인된 기기 목록을 확인하고 낯선 기기를 원격 로그아웃하는 화면
- 이메일 인증 안내 `email-verification` — 메일을 보낸 곳과 다시 보내기를 알려 주는 대기 화면
- 로그인 폼 `login-form` — 이메일과 비밀번호로 들어오기
- 매직 링크 `magic-link` — 비밀번호 대신 이메일로 보낸 일회용 링크를 눌러 로그인하는 방식
- 패스키 로그인 `passkey-login` — 비밀번호 대신 기기의 생체 인증과 패스키로 안전하게 로그인하는 화면
- 비밀번호 재설정 `password-reset` — 가입 여부를 드러내지 않는 재설정 요청
- 회원가입 폼 `signup-form` — 중복 이메일과 비밀번호 규칙을 미리 알려 주는 가입
- 2단계 인증 `two-factor-auth` — 비밀번호 다음에 일회용 코드로 한 번 더 확인

## 설정과 권한 — `settings.md`

설정 목록 · 알림 · 개인정보 · 권한

- 연결된 계정 `connected-accounts` — 마지막 로그인 수단은 해제하지 못하게 막는 계정 연결
- 쿠키 동의 배너 `cookie-consent-banner` — 필수만 허용·모두 허용·항목별 설정을 공정하게 제공하는 쿠키 동의 배너
- 언어 선택 `language-picker` — 각 언어를 그 언어로 적고 어느 말로도 찾게 하는 목록
- 알림 설정 `notification-settings` — 받을 알림을 주제와 채널별로 고르는 표
- 공개 범위 설정 `privacy-settings` — 공개 범위마다 누가 보는지 적고 내 데이터를 받게 하는 설정
- 설정 목록 `settings-list` — 바로 바뀌는 스위치와 다음 화면으로 가는 줄을 묶은 설정 → **SettingsList**
- 화면 모드 선택 `theme-switcher` — 시스템 설정이 지금 무엇인지 알려 주는 세 가지 선택 → **useTheme**

## 첫 실행 — `onboarding.md`

처음 온 사람이 길을 찾게 돕는 화면

- 코치마크 `coach-mark` — 버튼을 가리키는 한 번짜리 안내
- 일부만 허용 `limited-access` — 허용받은 범위만 쓰고 필요할 때 범위 바꾸기
- 온보딩 슬라이드 `onboarding-carousel` — 넘기며 보는 서비스 소개
- 권한 요청 안내 `permission-priming` — 시스템 요청 전에 권한이 필요한 이유 알리기
- 권한 거절 후 복구 `permission-recovery` — 거절 뒤 다시 켜는 길과 대체 행동
- 프로덕트 투어 `product-tour` — 여러 단계로 화면을 짚어 주기
- 프로필 설정 `profile-setup` — 닉네임과 사진을 처음 정하기
- 설정 체크리스트 `setup-checklist` — 처음 할 일 목록과 진행률
- 간편 로그인 `social-sign-in` — 외부 계정으로 바로 가입하고 로그인 → **client/auth 의 Google · Kakao 로그인 버튼**
- 스플래시 화면 `splash-screen` — 앱 시작 직후 준비하는 동안 보이는 화면
- 시스템 권한 요청 `system-permission-dialog` — 기기에서 권한 결정을 받는 단계
- 약관 동의 `terms-agreement` — 필수와 선택 약관을 구분하는 동의 화면
- 환영 화면 `welcome-screen` — 첫 방문 인사와 시작 버튼
- 새 기능 소개 `whats-new` — 업데이트 후 바뀐 점 안내

## 주문과 결제 — `checkout.md`

담고 결제하고 받고 되돌리는 화면 (쇼핑몰)

- 배송지 입력 `address-form` — 검색해서 고르고 상세 주소만 입력
- 장바구니 `cart` — 고른 상품만 합계에 넣는 장바구니
- 결제 금액 확인 `checkout-summary` — 합계를 이루는 금액과 필수 동의를 한곳에
- 주문 취소 `order-cancellation` — 환불 금액을 미리 계산해 보여 주는 취소
- 배송 조회 `order-tracking` — 지난 단계의 시각과 지금 단계를 보여 주는 배송 상태
- 결제 수단 선택 `payment-method` — 고른 수단에만 필요한 선택을 펼치는 결제 수단
- 장바구니 픽업 지점 찾기 `pickup-store-finder` — 장바구니 전체를 픽업할 수 있는 지점을 지도와 목록에서 함께 찾기
- 상품 옵션 조합 선택기 `product-variant-selector` — 색상·사이즈 조합의 재고에 맞춰 옵션을 고르고 구매 버튼 상태를 갱신
- 반품·교환 신청 `return-exchange` — 주문 일부만 골라 교환·반품하고, 사유에 따라 배송비 부담을 미리 보여 주기
- 비용 나누기 `split-bill` — 총액을 여러 명에게 합계가 맞게 나누고 수정 시 남은 금액 표시
- 정기 배송 주기 선택 `subscribe-and-save` — 한 번 구매와 정기 배송 가격을 나란히 두고, 주기를 바꾸면 다음 배송일을 바로 갱신하기

## 가격과 할인 표시 — `pricing-display.md`

가격 · 혜택 · 조건 표시 (쇼핑몰)

- 묶음 할인 `bundle-deal` — 몇 개부터 얼마가 싸지는지 표시
- 마감 타이머 `countdown` — 실제 종료 시각까지 남은 시간
- 쿠폰 받기 `coupon-claim` — 조건을 보고 쿠폰을 받는 카드
- 할인율 배지 `discount-badge` — 검증된 기준가로 계산한 할인율
- 무료배송 진행 바 `free-shipping-progress` — 무료배송까지 남은 금액
- 재고 표시 `low-stock-indicator` — 실제 남은 재고와 품절을 안내
- 최저가 표시 `lowest-price-label` — 비교 기간과 범위를 밝힌 최저가
- 요금제 비교 `pricing-plan-comparison` — 요금제의 전체 가격·청구 주기·혜택을 나란히 비교
- 적립금 표시 `reward-points` — 적립 예정 금액과 지급 조건
- 취소선 가격 `strikethrough-price` — 기준 가격과 실제 적용 가격을 함께 표시

## AI 화면 — `ai.md`

AI 와 대화하고 결과를 다루는 화면 (AI 기능)

- 에이전트 단계 `agent-steps` — 진행 중인 작업과 끝낸 단계를 순서대로
- 캔버스 분할 뷰 `canvas-split-view` — AI 대화와 생성된 문서·코드를 나란히 두고 함께 편집하는 분할 화면
- 채팅 화면 `chat-interface` — 주고받는 말풍선 대화
- 출처 표시 `citation` — 답변 근거 링크
- 컨텍스트 관리 `context-pills` — AI가 참고 중인 파일과 기억을 칩으로 보여 주고 필요 없는 항목을 제외하는 UI
- 고쳐 묻기 `edit-prompt` — 보낸 질문을 고쳐 그 지점부터 다시 묻기
- 파일 첨부 `file-attachment` — 보낼 자료를 첨부하고 확인하거나 빼기
- 인라인 AI 호출 `inline-ai` — 에디터 안에서 흐름을 끊지 않고 바로 AI 명령을 호출해 문장을 다듬는 패턴
- 모델 선택 `model-picker` — 답할 모델 고르기
- 프롬프트 입력 `prompt-input` — 첨부와 전송·중지가 있는 입력창
- 답변 다시 생성 `regenerate-response` — 새 답변을 만들고 이전 답변과 비교
- 답변 평가 `response-feedback` — 복사·좋아요·싫어요·다시 생성
- 스트리밍 응답 `streaming-text` — 답이 써지듯 들어오기
- 추천 질문 `suggested-prompts` — 눌러서 바로 묻는 예시
- 생각 중 표시 `thinking-indicator` — 답을 만드는 중 표시
- 도구 실행 승인 `tool-approval` — AI 에이전트가 외부 작업을 실행하기 전 사용자 승인을 받는 카드
- 음성 대화 모드 `voice-mode` — 듣기·생각·말하기 상태와 실시간 자막으로 AI와 음성 대화를 이어 가는 화면

## 다크 패턴 — `dark-patterns.md`

하지 말 것 — 사용자를 속이는 화면

- 컨펌셰이밍 `confirmshaming` — 거절 버튼에 죄책감을 씌우기
- 위장 광고 `disguised-ads` — 콘텐츠처럼 보이는 광고
- 가짜 희소성 `fake-scarcity` — 실제와 다른 재고·조회 수로 구매 압박
- 가짜 긴급함 `fake-urgency` — 끝난 뒤에도 초기화되는 가짜 마감
- 몰래 자동 결제 `forced-continuity` — 전환 조건을 숨긴 채 체험을 유료 결제로 넘기기
- 숨은 비용 `hidden-costs` — 마지막 단계에서 붙는 요금
- 반복 요청 `nagging` — 닫아도 계속 뜨는 요청
- 미리 체크된 동의 `pre-checked-opt-in` — 마케팅 동의를 기본으로 켜 두기
- 해지 미로 `roach-motel` — 가입은 쉽고 해지는 어렵게
- 장바구니 몰래 담기 `sneak-into-basket` — 동의 없이 상품이나 옵션을 장바구니에 추가

## 헷갈리는 UI — `confusing-ui.md`

비슷한 두 UI 의 차이(토스트 / 스낵바, 필터 / 정렬, 닫기 / 뒤로 가기 등).
