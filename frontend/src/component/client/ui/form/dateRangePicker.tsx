import Calendar, { type RangeValue } from "@/component/client/ui/form/calendar";

/** 빠른 기간 칩 하나 */
export type RangePreset = { label: string; range: () => RangeValue };

const today = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};
const daysAgo = (n: number) => {
  const d = today();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - n);
};

/** 기본 빠른 기간 — 오늘 기준. 다른 묶음은 presets 로 넘긴다 */
const DEFAULT_PRESETS: RangePreset[] = [
  { label: "오늘", range: () => ({ start: today(), end: today() }) },
  { label: "최근 7일", range: () => ({ start: daysAgo(6), end: today() }) },
  { label: "최근 30일", range: () => ({ start: daysAgo(29), end: today() }) },
  {
    label: "이번 달",
    range: () => {
      const d = today();
      return { start: new Date(d.getFullYear(), d.getMonth(), 1), end: d };
    },
  },
  {
    label: "지난 달",
    range: () => {
      const d = today();
      return {
        start: new Date(d.getFullYear(), d.getMonth() - 1, 1),
        end: new Date(d.getFullYear(), d.getMonth(), 0),
      };
    },
  },
];

/**
 * DateRangePicker 컴포넌트 Props
 *
 * @property value     { start, end } (Calendar 의 RangeValue)
 * @property onChange  기간이 정해질 때 (달력 '확인' · 칩 누르기)
 * @property presets   빠른 기간 칩. [] 면 칩 없음
 * @property label     묶음 이름 (기본 "기간")
 * @property disabled  비활성
 */
interface DateRangePickerProps {
  value: RangeValue;
  onChange: (value: RangeValue) => void;
  presets?: RangePreset[];
  label?: string;
  disabled?: boolean;
}

const sameDay = (a: Date | null, b: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();

/**
 * 기간 고르기 — Calendar(범위 달력) + 빠른 기간 칩
 *
 * - 목록 거르기 줄에 한 줄로 놓인다. 좁은 폭에서는 칩이 아랫줄로 내려간다
 * - 칩은 지금 기간과 같으면 눌린 상태(aria-pressed)
 * - 시작 ≤ 끝은 Calendar 가 지킨다 (거꾸로 고르면 앞뒤를 바꾼다)
 *
 * @example
 * ```tsx
 * const [range, setRange] = useState<RangeValue>({ start: null, end: null });
 * <DateRangePicker value={range} onChange={setRange} />
 * ```
 */
const DateRangePicker = ({
  value,
  onChange,
  presets = DEFAULT_PRESETS,
  label = "기간",
  disabled = false,
}: DateRangePickerProps) => (
  <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
    <Calendar value={value} onChange={onChange} disabled={disabled} aria-label={label} />
    {presets.length > 0 && (
      <div className="flex flex-wrap items-center gap-1">
        {presets.map((preset) => {
          const r = preset.range();
          const on = sameDay(r.start, value.start) && sameDay(r.end, value.end);
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={on}
              disabled={disabled}
              onClick={() => onChange(r)}
              className={`inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-md border px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus disabled:cursor-not-allowed disabled:opacity-40 ${
                on
                  ? "border-primary bg-primary text-text-inverse"
                  : "border-input-border text-text-sub hover:bg-bg-hover hover:text-text-main"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    )}
  </div>
);

export default DateRangePicker;
