import {
  isValidElement,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import DropdownMenu from "@/component/client/ui/overlay/dropdownMenu";
import { cx } from "@/component/client/ui/styles";

const COUNT_TONE = {
  neutral: "bg-bg-active text-text-sub",
  error: "bg-error text-text-inverse",
  warning: "bg-warning-bg text-warning",
  info: "bg-info-bg text-info",
} as const;

export type TabItem<T extends string> = {
  value: T;
  label: ReactNode;
  /** 이름 옆 건수 알약 */
  count?: number;
  /** 급한 건수에 상태색 (0 이면 neutral) */
  countTone?: keyof typeof COUNT_TONE;
};

/**
 * Tabs 컴포넌트 Props
 *
 * @property value       지금 고른 탭
 * @property onChange    탭을 고를 때
 * @property items       탭 목록
 * @property id          주면 같은 id 의 TabPanel 과 aria-controls 로 이어진다
 * @property overflow    넘칠 때 — "scroll"(기본): 옆으로 밀기, "menu": 안 들어가는 탭을 '더 보기' 목록으로
 * @property moreLabel   '더 보기' 단추 글
 * @property aria-label  탭 묶음 이름 — 한 화면에 탭 줄이 둘 이상이면 무엇을 나누는 탭인지 준다
 */
interface TabsProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  items: TabItem<T>[];
  id?: string;
  overflow?: "scroll" | "menu";
  moreLabel?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

/** 탭 이름을 글로 — 메뉴 항목 · 단추 이름에 쓴다 */
const textOf = (n: ReactNode, fallback: string): string => {
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map((x) => textOf(x, "")).join("") || fallback;
  if (isValidElement<{ children?: ReactNode }>(n)) return textOf(n.props.children, fallback);
  return fallback;
};

const TAB_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-line-focus";

/**
 * 밑줄 탭 — 같은 화면 안에서 내용 묶음을 바꾼다 (화면 이동은 메뉴 · 링크)
 *
 * - ←→ · Home · End 로 탭을 옮기고, 고른 탭만 Tab 으로 닿는다 (WAI-ARIA tabs)
 * - 양식 안에 놓여도 탭을 누를 때 제출되지 않는다 (type=button)
 * - overflow="menu": 한 줄에 다 안 들어가는 탭을 오른쪽 '더 보기' 목록(DropdownMenu)으로 접는다. 고른 탭이 그 안에 있으면 단추 이름이 "더 보기, {탭} 선택됨" 이 된다. 기본("scroll")은 탭 줄을 옆으로 민다
 *
 * @example
 * ```tsx
 * <Tabs id="notice" aria-label="공지 상태" value={tab} onChange={setTab} items={[{ value: "all", label: "전체", count: 12 }, { value: "draft", label: "임시 저장", count: 2, countTone: "warning" }]} />
 * <TabPanel id="notice" value="all" current={tab}>…</TabPanel>
 * ```
 */
const Tabs = <T extends string>({
  value,
  onChange,
  items,
  id,
  overflow = "scroll",
  moreLabel = "더 보기",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: TabsProps<T>) => {
  const menu = overflow === "menu";
  const listRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  // 보이는 탭 개수 — 넘치는 탭은 지우지 않고 보이지 않게(visibility) 둔 채 폭을 잰다 (다시 넓어지면 돌아온다)
  const [cut, setCut] = useState(items.length);
  const count = items.length;
  // 같은 탭 묶음이면 items 배열이 새로 와도 다시 재지 않는다
  const keys = items.map((it) => it.value).join("\u0000");

  useLayoutEffect(() => {
    const list = listRef.current;
    const box = list?.parentElement;
    if (!menu || !list || !box) {
      setCut(count);
      return;
    }
    const fit = () => {
      const avail = box.clientWidth;
      const tabs = [...list.querySelectorAll<HTMLElement>("[data-tab]")];
      const widths = tabs.map((t) => t.offsetWidth + 4); // gap-1
      const total = widths.reduce((a, b) => a + b, 0);
      // 잴 수 없으면(배치 전) 모두 보인다
      if (!avail || !total || total <= avail) {
        setCut(tabs.length);
        return;
      }
      const room = avail - (moreRef.current?.offsetWidth || 96);
      let used = 0;
      let n = 0;
      while (n < widths.length && used + widths[n] <= room) used += widths[n++];
      setCut(n);
    };
    fit();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit);
    // 바깥 폭뿐 아니라 탭 묶음 · 탭마다의 폭(건수 · 이름이 바뀔 때)이 바뀌어도 다시 잰다
    ro?.observe(box);
    ro?.observe(list);
    list.querySelectorAll<HTMLElement>("[data-tab]").forEach((t) => ro?.observe(t));
    return () => ro?.disconnect();
  }, [menu, keys, count]);

  const shown = menu ? items.slice(0, cut) : items;
  const hidden = menu ? items.slice(cut) : [];
  const pickedHidden = hidden.find((it) => it.value === value);
  // 고른 탭이 '더 보기' 안에 있으면 보이는 첫 탭이 Tab 자리를 갖는다
  const tabStop = pickedHidden ? shown[0]?.value : value;

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) || !shown.length) return;
    e.preventDefault();
    const i = shown.findIndex((it) => it.value === value);
    const n = shown.length;
    let to: number;
    if (e.key === "Home") to = 0;
    else if (e.key === "End") to = n - 1;
    else if (i < 0) to = e.key === "ArrowRight" ? 0 : n - 1;
    else to = (i + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
    const next = shown[to];
    onChange(next.value);
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-tab="${next.value}"]`)?.focus();
  };

  const renderTab = (it: TabItem<T>, i: number) => {
    const off = menu && i >= cut;
    const on = value === it.value;
    return (
      <button
        key={it.value}
        type="button"
        role="tab"
        data-tab={it.value}
        id={id ? `${id}-tab-${it.value}` : undefined}
        aria-controls={id ? `${id}-panel-${it.value}` : undefined}
        aria-selected={on}
        tabIndex={!off && tabStop === it.value ? 0 : -1}
        onClick={() => onChange(it.value)}
        className={cx(
          "inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors",
          TAB_RING,
          on ? "border-primary text-text-main" : "border-transparent text-text-sub hover:text-text-main",
          off && "invisible absolute left-0 top-0",
        )}
      >
        {it.label}
        {it.count !== undefined && (
          <span
            className={cx(
              "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums",
              COUNT_TONE[it.count > 0 ? (it.countTone ?? "neutral") : "neutral"],
            )}
          >
            {it.count}
          </span>
        )}
      </button>
    );
  };

  if (!menu) {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onKeyDown={handleKeyDown}
        className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-line [scrollbar-width:none]"
      >
        {items.map(renderTab)}
      </div>
    );
  }

  const pickedText = pickedHidden ? textOf(pickedHidden.label, pickedHidden.value) : "";
  return (
    <div className="flex min-w-0 items-stretch border-b border-line">
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onKeyDown={handleKeyDown}
        className="relative flex min-w-0 flex-1 gap-1 overflow-hidden"
      >
        {items.map(renderTab)}
      </div>
      {hidden.length > 0 && (
        <DropdownMenu
          label={moreLabel}
          align="end"
          items={hidden.map((it) => ({
            label: `${textOf(it.label, it.value)}${it.count !== undefined ? ` ${it.count}` : ""}`,
            current: it.value === value,
            onSelect: () => onChange(it.value),
          }))}
          trigger={
            <button
              ref={moreRef}
              type="button"
              aria-label={pickedHidden ? `${moreLabel}, ${pickedText} 선택됨` : moreLabel}
              className={cx(
                "inline-flex shrink-0 items-center gap-1 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors",
                TAB_RING,
                pickedHidden ? "border-primary text-text-main" : "border-transparent text-text-sub hover:text-text-main",
              )}
            >
              {pickedHidden ? pickedText : moreLabel}
              <ChevronDown aria-hidden className="h-3.5 w-3.5" />
            </button>
          }
        />
      )}
    </div>
  );
};

export default Tabs;
