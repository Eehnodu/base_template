import { useId, type CSSProperties } from "react";
import { cx, LABEL } from "@/component/client/ui/styles";

// 기본 range 칸을 토큰 색으로 — 손잡이 20px(손가락으로 잡기 쉽게), 채운 쪽은 주 색. 화살표 · PageUp/Down · Home/End · 터치는 브라우저가 그대로 한다
const THUMB_WK =
  "[&::-webkit-slider-thumb]:mt-[-7px] [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-bg-card [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow [&:focus-visible::-webkit-slider-thumb]:ring-2 [&:focus-visible::-webkit-slider-thumb]:ring-line-focus [&:focus-visible::-webkit-slider-thumb]:ring-offset-2 [&:focus-visible::-webkit-slider-thumb]:ring-offset-bg";

const THUMB_MOZ =
  "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-bg-card [&::-moz-range-thumb]:bg-primary [&:focus-visible::-moz-range-thumb]:ring-2 [&:focus-visible::-moz-range-thumb]:ring-line-focus";

const RANGE = cx("h-5 w-full cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full", THUMB_WK, THUMB_MOZ);

/**
 * 범위 안의 값 하나(음량 · 할인율 · 반경). 정확한 값이 중요하면 NumberStepper · InputBox 를 함께 둔다. 지금 값은 이름 오른쪽 output 에 format 으로 보이고, 읽기 프로그램도 같은 글(aria-valuetext)을 읽는다.
 * <Slider label="검색 반경" value={km} onChange={setKm} min={1} max={50} format={(v) => `${v}km`} />
 */
const Slider = ({ label, value, onChange, min = 0, max = 100, step = 1, format = String, disabled, hideLabel }: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (v: number) => string;
  disabled?: boolean;
  hideLabel?: boolean;
}) => {
  const id = useId();
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className={cx("flex items-center justify-between gap-3", hideLabel && "sr-only")}>
        <label htmlFor={id} className={LABEL}>
          {label}
        </label>
        <output htmlFor={id} className="text-sm tabular-nums text-text-main">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--pct": `${pct}%` } as CSSProperties}
        className={cx(
          RANGE,
          "[&::-webkit-slider-runnable-track]:[background:linear-gradient(to_right,rgb(var(--primary))_var(--pct),rgb(var(--border-strong))_var(--pct))] [&::-moz-range-progress]:h-1.5 [&::-moz-range-progress]:rounded-full [&::-moz-range-progress]:bg-primary [&::-moz-range-track]:bg-line-strong",
        )}
      />
    </div>
  );
};

export default Slider;
