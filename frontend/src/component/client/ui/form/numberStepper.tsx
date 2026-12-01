import { useId, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Minus, Plus } from "lucide-react";
import { cx, RING, CONTROL_H, TOUCH, UNDER, widthOf, restOf } from "@/component/client/ui/styles";

/**
 * 수량처럼 작은 정수를 − · + 로 바꾸는 칸(role=spinbutton). ↑↓ 한 단계, PageUp/Down 열 단계, Home · End 끝값. 직접 친 값은 칸을 떠날 때(Enter 도) 범위 안으로 맞춘다.
 * 단추 이름은 "{label} 줄이기 · 늘리기". 끝값에 닿으면 그 단추가 꺼지고 이유(limitText, 기본 "최대 N{unit}까지 고를 수 있습니다")를 칸 아래 글로 알린다(높이는 그대로).
 * 높이는 InputBox 와 같은 40px(CONTROL_H.md). 금액 · 큰 수는 InputBox(inputMode="numeric")를 쓴다.
 * <NumberStepper label="수량" value={qty} onChange={setQty} min={1} max={5} unit="개" limitText="한 번에 5개까지 살 수 있습니다" />
 */
const NumberStepper = ({ value, onChange, label, min = 0, max = Number.MAX_SAFE_INTEGER, step = 1, unit = "", limitText, disabled, invalid, id, className, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy }: {
  value: number;
  onChange: (v: number) => void;
  /** 무엇의 수인지 — 칸 이름 · 단추 이름에 쓴다(예: "수량") */
  label: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  limitText?: string;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  className?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}) => {
  const [draft, setDraft] = useState<string | null>(null);
  const hintId = useId();
  /** 친 글을 정수로 — 소수점 뒤는 버리고(정수 칸) 숫자 · 앞 '-' 만 본다. 숫자가 없으면 NaN(0 은 0 으로 받는다) */
  const toInt = (t: string) => {
    const m = /^-?\d+/.exec(t.split(".")[0].replace(/[^\d-]/g, ""));
    return m ? Number(m[0]) : NaN;
  };
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const set = (n: number) => {
    const v = clamp(n);
    if (v !== value) onChange(v);
  };
  const commit = () => {
    if (draft === null) return;
    setDraft(null);
    const n = toInt(draft);
    if (!Number.isNaN(n)) set(n);
  };
  const atMax = value >= max;
  const atMin = value <= min;
  const finiteMax = max < Number.MAX_SAFE_INTEGER;
  const limit = atMax && finiteMax ? limitText ?? `최대 ${max}${unit}까지 고를 수 있습니다` : "";
  const onKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    const by: Record<string, number> = { ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 };
    if (by[e.key] !== undefined) return e.preventDefault(), setDraft(null), set((draft !== null && !Number.isNaN(toInt(draft)) ? toInt(draft) : value) + by[e.key]);
    if (e.key === "Home") return e.preventDefault(), setDraft(null), set(min);
    if (e.key === "End" && finiteMax) return e.preventDefault(), setDraft(null), set(max);
    if (e.key === "Enter") return e.preventDefault(), commit();
  };
  const btn = cx("relative flex w-10 shrink-0 items-center justify-center text-text-sub transition-colors hover:bg-bg-hover hover:text-text-main disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent", RING, TOUCH);
  return (
    <div className={cx("relative", widthOf(className) === "w-full" ? "w-32" : widthOf(className))}>
      <div className={cx("flex items-stretch overflow-hidden rounded-md border bg-input-bg focus-within:ring-2", CONTROL_H.md, invalid ? "border-error focus-within:ring-error/20" : "border-input-border focus-within:border-line-focus focus-within:ring-line-focus/30", disabled && "opacity-50", restOf(className))}>
        <button type="button" aria-label={`${label} 줄이기`} disabled={disabled || atMin} onClick={() => set(value - step)} className={btn}>
          <Minus aria-hidden size={16} />
        </button>
        <input
          id={id}
          type="text"
          role="spinbutton"
          inputMode="numeric"
          autoComplete="off"
          aria-label={ariaLabelledBy ? undefined : label}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={[ariaDescribedBy, limit ? hintId : ""].filter(Boolean).join(" ") || undefined}
          aria-invalid={invalid || undefined}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={finiteMax ? max : undefined}
          aria-valuetext={`${value}${unit}`}
          disabled={disabled}
          value={draft ?? String(value)}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={onKey}
          className="min-w-0 flex-1 border-x border-line bg-transparent text-center text-base tabular-nums text-text-main outline-none sm:text-sm"
        />
        <button type="button" aria-label={`${label} 늘리기`} disabled={disabled || atMax} onClick={() => set(value + step)} className={btn}>
          <Plus aria-hidden size={16} />
        </button>
      </div>
      <span id={hintId} aria-live="polite" className={cx(UNDER, "text-text-sub")}>
        {limit}
      </span>
    </div>
  );
};

export default NumberStepper;
