import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { cx, RING, CONTROL_H, FIELD, INVALID, widthOf, restOf } from "@/component/client/ui/styles";
import { useFloating } from "@/hooks/common/useFloating";
import { focusablesIn } from "@/hooks/common/useOverlay";
import { pad2, thisMonth } from "@/utils/format/ymd";

const ym = (y: number, m: number) => `${y}-${pad2(m)}`;

/**
 * 달 고르기(정산 월 · 보고서 월) — 칸을 누르면 연도 넘기기 + 12달 판이 뜬다. 값은 "YYYY-MM"(비면 ""), 칸에는 "2026년 10월".
 * 달 단추 이름은 "2026년 10월"(aria-pressed 로 고른 달), 이전 · 다음 해 단추 이름에 옮길 연도, 바뀐 연도는 읽어 준다. min · max 밖의 달 · 해는 꺼진다(아직 오지 않은 달은 max={thisMonth()}).
 * ←→ 한 달, ↑↓ 석 달씩 옮기고 Enter 로 고른다. Esc · 바깥 누르기로 닫히고 칸으로 돌아온다.
 * <MonthPicker aria-label="정산 월" value={m} onChange={setM} max={thisMonth()} />
 */
const MonthPicker = ({ value, onChange, min, max, placeholder = "월 선택", disabled, invalid, id, className, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy }: {
  value: string;
  onChange: (v: string) => void;
  min?: string;
  max?: string;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}) => {
  const [open, setOpen] = useState(false);
  const picked = /^\d{4}-\d{2}$/.test(value) ? value : "";
  const [year, setYear] = useState(() => Number((picked || thisMonth()).slice(0, 4)));
  const anchor = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const popId = useId();
  const valueId = useId();
  const { style, placed } = useFloating(open, anchor, pop, () => setOpen(false));
  const out = (s: string) => (!!min && s < min) || (!!max && s > max);
  const minY = min ? Number(min.slice(0, 4)) : -Infinity;
  const maxY = max ? Number(max.slice(0, 4)) : Infinity;
  const word = (s: string) => `${Number(s.slice(0, 4))}년 ${Number(s.slice(5, 7))}월`;
  useEffect(() => {
    if (!open || !placed) return;
    const b = pop.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]:not(:disabled)') ?? pop.current?.querySelector<HTMLButtonElement>("[data-month]:not(:disabled)");
    (b ?? pop.current)?.focus({ preventScroll: true }); // 열린 직후 한 번만
  }, [open, placed]);
  const closeBack = () => {
    setOpen(false);
    anchor.current?.focus();
  };
  const show = () => {
    if (disabled) return;
    setYear(Number((picked || (max && thisMonth() > max ? max : thisMonth())).slice(0, 4)));
    setOpen(true);
  };
  const onPanelKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") return e.preventDefault(), e.stopPropagation(), closeBack();
    const cur = (document.activeElement as HTMLElement | null)?.dataset?.month;
    const by: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
    if (cur && by[e.key]) {
      e.preventDefault();
      const n = Number(cur) + by[e.key];
      if (n >= 1 && n <= 12) pop.current?.querySelector<HTMLButtonElement>(`[data-month="${n}"]`)?.focus();
      return;
    }
    if (e.key === "Tab") {
      const f = focusablesIn(pop.current);
      const i = f.indexOf(document.activeElement as HTMLElement);
      if ((e.shiftKey && i <= 0) || (!e.shiftKey && i === f.length - 1)) {
        e.preventDefault();
        closeBack();
      }
    }
  };
  const nav = cx("flex h-8 w-8 items-center justify-center rounded-md text-text-sub transition-colors hover:bg-bg-hover hover:text-text-main disabled:cursor-not-allowed disabled:opacity-40", RING);
  return (
    <div className={cx("relative", widthOf(className))}>
      <button
        ref={anchor}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? popId : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={[(ariaLabel || ariaLabelledBy) && picked ? valueId : "", ariaDescribedBy].filter(Boolean).join(" ") || undefined}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        className={cx(FIELD, CONTROL_H.md, "flex items-center justify-between gap-2 pr-2.5 text-left tabular-nums", invalid && INVALID, open && "border-primary ring-2 ring-primary/20", restOf(className))}
      >
        <span id={valueId} className={cx("min-w-0 flex-1 truncate", !picked && "text-text-placeholder")}>
          {picked ? word(picked) : placeholder}
        </span>
        <CalendarDays size={16} aria-hidden className="shrink-0 text-text-sub" />
      </button>
      {open &&
        createPortal(
          <div ref={pop} id={popId} data-float="" role="dialog" aria-label="월 선택" tabIndex={-1} style={{ ...style, width: 264 }} onKeyDown={onPanelKey} className={cx("fixed max-w-[calc(100vw-16px)] overflow-auto rounded border border-line bg-bg-card p-2 text-text-main shadow-lg outline-none", "z-60")}>
            <div className="flex items-center justify-between gap-2 px-1 pb-2">
              <button type="button" aria-label={`이전 해, ${year - 1}년`} disabled={year - 1 < minY} onClick={() => setYear((y) => y - 1)} className={nav}>
                <ChevronLeft aria-hidden size={18} />
              </button>
              <span aria-live="polite" className="text-sm font-bold tabular-nums">{`${year}년`}</span>
              <button type="button" aria-label={`다음 해, ${year + 1}년`} disabled={year + 1 > maxY} onClick={() => setYear((y) => y + 1)} className={nav}>
                <ChevronRight aria-hidden size={18} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 12 }, (_, i) => {
                const s = ym(year, i + 1);
                const on = s === picked;
                return (
                  <button
                    key={s}
                    type="button"
                    data-month={i + 1}
                    aria-label={word(s)}
                    aria-pressed={on}
                    disabled={out(s)}
                    onClick={() => {
                      onChange(s);
                      closeBack();
                    }}
                    className={cx("h-9 rounded-md text-sm tabular-nums transition-colors disabled:cursor-not-allowed disabled:opacity-40", RING, on ? "bg-primary font-semibold text-text-inverse" : "hover:bg-bg-hover")}
                  >
                    {`${i + 1}월`}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default MonthPicker;
