import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cx, RING, TOUCH, TONE, type Tone } from "@/component/client/ui/styles";
import { pad2, toYmd, fromYmd } from "@/utils/format/ymd";

export type CalendarEvent = { id: string; date: string; title: string; time?: string; tone?: Tone };

const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

const monthOf = (s: string) => {
  const m = /^(\d{4})-(\d{2})$/.exec(s);
  return m ? { y: +m[1], m: +m[2] - 1 } : { y: new Date().getFullYear(), m: new Date().getMonth() };
};

const ymOf = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;

const ymWord = (d: Date) => `${d.getFullYear()}년 ${d.getMonth() + 1}월`;

/**
 * 한 달 일정 보기(읽기 위주) — 날마다 일정 제목 두 개까지(좁은 화면은 점), 날짜를 누르면 아래에 그날 일정 목록. 날짜 단추 이름에 "일정 N개"를 넣어 점만으로 알리지 않는다.
 * 오늘은 aria-current="date", 고른 날은 aria-pressed. 달 이름 · 그날 목록은 바뀌면 읽어 준다. 날짜 칸은 하나만 Tab 자리이고 화살표(하루 · 한 주) · Home · End 로 옮긴다(달을 넘으면 달이 바뀐다).
 * 늘 6주로 그려 달을 옮겨도 높이가 같다. 기간 입력은 Calendar · DateRangePicker (base 에는 날짜 하나만 고르는 칸이 따로 없다).
 * <ScheduleCalendar month={m} onMonthChange={setM} events={events} selected={day} onSelect={setDay} />
 */
const ScheduleCalendar = ({ month, onMonthChange, events, selected, onSelect, label = "일정 달력" }: {
  /** "YYYY-MM" */
  month: string;
  onMonthChange: (month: string) => void;
  events: CalendarEvent[];
  /** "YYYY-MM-DD" */
  selected?: string;
  onSelect?: (date: string) => void;
  label?: string;
}) => {
  const { y, m } = monthOf(month);
  const today = toYmd(new Date());
  const byDate = new Map<string, CalendarEvent[]>();
  for (const e of events) byDate.set(e.date, [...(byDate.get(e.date) ?? []), e]);
  const lead = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const cells = Array.from({ length: 42 }, (_, i) => (i >= lead && i < lead + days ? toYmd(new Date(y, m, i - lead + 1)) : null));
  const inMonth = (s?: string) => !!s && s.slice(0, 7) === month;
  const [focus, setFocus] = useState<string>(() => (inMonth(selected) ? selected! : inMonth(today) ? today : `${month}-01`));
  const stop = inMonth(focus) ? focus : inMonth(selected) ? selected! : inMonth(today) ? today : `${month}-01`;
  const grid = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-date="${stop}"]`)?.focus();
  });
  const title = ymWord(new Date(y, m, 1));
  const go = (n: number) => onMonthChange(ymOf(new Date(y, m + n, 1)));
  const dayName = (s: string) => {
    const d = fromYmd(s)!;
    return `${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEK[d.getDay()]}요일`;
  };
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const by: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const cur = fromYmd(stop);
    if (!cur) return;
    let next: Date | null = null;
    if (by[e.key]) next = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + by[e.key]);
    else if (e.key === "Home") next = new Date(y, m, 1);
    else if (e.key === "End") next = new Date(y, m + 1, 0);
    if (!next) return;
    e.preventDefault();
    const s = toYmd(next);
    moved.current = true;
    setFocus(s);
    if (s.slice(0, 7) !== month) onMonthChange(s.slice(0, 7));
  };
  const list = selected ? byDate.get(selected) ?? [] : [];
  const navBtn = cx("relative flex h-10 w-10 items-center justify-center rounded-md text-text-sub transition-colors hover:bg-bg-hover hover:text-text-main", RING, TOUCH);
  return (
    <section aria-label={label} className="flex min-w-0 flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <button type="button" aria-label={`이전 달, ${ymWord(new Date(y, m - 1, 1))}`} onClick={() => go(-1)} className={navBtn}>
          <ChevronLeft aria-hidden size={18} />
        </button>
        <h2 aria-live="polite" className="text-base font-bold tabular-nums text-text-main">
          {title}
        </h2>
        <button type="button" aria-label={`다음 달, ${ymWord(new Date(y, m + 1, 1))}`} onClick={() => go(1)} className={navBtn}>
          <ChevronRight aria-hidden size={18} />
        </button>
      </div>
      <div ref={grid} onKeyDown={onKey} className="grid grid-cols-7 overflow-hidden rounded-lg border border-line bg-line [gap:1px]">
        {WEEK.map((w, i) => (
          <span key={w} aria-hidden className={cx("bg-bg-sub py-1.5 text-center text-xs font-semibold", i === 0 ? "text-error" : "text-text-sub")}>
            {w}
          </span>
        ))}
        {cells.map((s, i) => {
          if (!s) return <span key={`e${i}`} aria-hidden className="h-14 bg-bg-card sm:h-24" />;
          const evs = byDate.get(s) ?? [];
          const name = `${dayName(s)}, ${evs.length ? `일정 ${evs.length}개` : "일정 없음"}`;
          const isSel = s === selected;
          return (
            <button
              key={s}
              type="button"
              data-date={s}
              tabIndex={s === stop ? 0 : -1}
              aria-label={name}
              aria-current={s === today ? "date" : undefined}
              aria-pressed={onSelect ? isSel : undefined}
              onClick={() => {
                setFocus(s);
                onSelect?.(s);
              }}
              className={cx("flex h-14 flex-col items-stretch gap-0.5 overflow-hidden p-1 text-left transition-colors focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-line-focus sm:h-24", isSel ? "bg-bg-card [background-image:linear-gradient(rgb(var(--primary)/0.1),rgb(var(--primary)/0.1))]" : "bg-bg-card hover:bg-bg-hover")}
            >
              <span aria-hidden className={cx("flex h-6 w-6 items-center justify-center self-start rounded-full text-xs tabular-nums", s === today ? "bg-primary font-bold text-text-inverse" : i % 7 === 0 ? "text-error" : "text-text-main")}>
                {Number(s.slice(8))}
              </span>
              <span aria-hidden className="hidden min-w-0 flex-col gap-0.5 sm:flex">
                {evs.slice(0, 2).map((e) => (
                  <span key={e.id} className={cx("truncate rounded-md border px-1 text-xs leading-4", TONE[e.tone ?? "primary"])}>
                    {e.title}
                  </span>
                ))}
                {evs.length > 2 && <span className="px-1 text-xs leading-4 text-text-sub">{`+${evs.length - 2}`}</span>}
              </span>
              {evs.length > 0 && <span aria-hidden className="mx-auto mt-auto h-1.5 w-1.5 rounded-full bg-primary sm:hidden" />}
            </button>
          );
        })}
      </div>
      {onSelect && (
        <div aria-live="polite" className="min-h-11">
          {selected && (
            <>
              <h3 className="text-sm font-bold text-text-main">{`${dayName(selected)} 일정`}</h3>
              {list.length ? (
                <ul className="mt-1.5 flex flex-col gap-1">
                  {list.map((e) => (
                    <li key={e.id} className="flex gap-3 text-sm text-text-main">
                      {e.time && <span className="w-12 shrink-0 tabular-nums text-text-sub">{e.time}</span>}
                      <span className="min-w-0">{e.title}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1.5 text-sm text-text-sub">일정이 없습니다</p>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default ScheduleCalendar;
