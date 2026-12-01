import { Check } from "lucide-react";
import { cx, RING, CONTROL_H, TOUCH, TONE } from "@/component/client/ui/styles";

/**
 * 목록 위 거르기 칩 — 칩마다 눌림 단추(aria-pressed), 켜지면 주 색 + 체크(색만이 아님). 칩 묶음은 이름 있는 group. 체크 자리는 늘 잡아 두어 켜도 칩 폭이 그대로다.
 * multiple={false} 면 하나만(다시 누르면 꺼짐). 거른 결과 건수(resultText, 예: "32건")는 바뀔 때 읽어 준다. 보기가 많으면(8개 넘음) MultiSelect.
 * <FilterChips label="상태" options={[{ value: "new", label: "신규", count: 3 }, { value: "done", label: "완료" }]} value={st} onChange={setSt} resultText={`${rows.length}건`} />
 */
const FilterChips = <T extends string>({ label, options, value, onChange, multiple = true, resultText }: {
  label: string;
  options: { value: T; label: string; count?: number }[];
  value: T[];
  onChange: (v: T[]) => void;
  multiple?: boolean;
  resultText?: string;
}) => {
  const toggle = (v: T) => {
    const on = value.includes(v);
    if (!multiple) return onChange(on ? [] : [v]);
    const next = on ? value.filter((x) => x !== v) : [...value, v];
    onChange(options.map((o) => o.value).filter((x) => next.includes(x)));
  };
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      {options.map((o) => {
        const on = value.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => toggle(o.value)}
            className={cx(
              "relative inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-3 text-sm font-semibold transition-colors",
              CONTROL_H.sm,
              RING,
              TOUCH,
              on ? TONE.primary : "border-line-strong bg-bg-card text-text-sub hover:bg-bg-hover hover:text-text-main",
            )}
          >
            <span aria-hidden className={cx("flex h-3.5 w-3.5 items-center justify-center", !on && "invisible")}>
              <Check size={14} />
            </span>
            {o.label}
            {o.count !== undefined && <span className="tabular-nums opacity-80">{o.count}</span>}
          </button>
        );
      })}
      <span aria-live="polite" className="sr-only">
        {resultText}
      </span>
    </div>
  );
};

export default FilterChips;
