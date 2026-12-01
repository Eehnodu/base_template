import { useId } from "react";
import { cx, LABEL } from "@/component/client/ui/styles";

// 기본 range 칸을 토큰 색으로 — 손잡이 20px(손가락으로 잡기 쉽게), 채운 쪽은 주 색. 화살표 · PageUp/Down · Home/End · 터치는 브라우저가 그대로 한다
const THUMB_WK =
  "[&::-webkit-slider-thumb]:mt-[-7px] [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-bg-card [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow [&:focus-visible::-webkit-slider-thumb]:ring-2 [&:focus-visible::-webkit-slider-thumb]:ring-line-focus [&:focus-visible::-webkit-slider-thumb]:ring-offset-2 [&:focus-visible::-webkit-slider-thumb]:ring-offset-bg";

const THUMB_MOZ =
  "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-bg-card [&::-moz-range-thumb]:bg-primary [&:focus-visible::-moz-range-thumb]:ring-2 [&:focus-visible::-moz-range-thumb]:ring-line-focus";

const RANGE = cx("h-5 w-full cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full", THUMB_WK, THUMB_MOZ);

/**
 * 범위(최솟값 ~ 최댓값) 고르기 — 가격대 · 기간 거르기. 손잡이마다 따로 된 range 칸이라 각각 키보드로 움직이고, 이름은 "{label} 최솟값 · 최댓값".
 * 두 손잡이는 서로 넘어가지 않는다(minGap 만큼 떨어진다). 지금 범위는 "{최소} ~ {최대}" 글로도 보인다.
 * <RangeSlider label="가격대" value={[lo, hi]} onChange={([a, b]) => (setLo(a), setHi(b))} min={0} max={500000} step={10000} format={(v) => `${v.toLocaleString()}원`} />
 */
const RangeSlider = ({ label, value, onChange, min = 0, max = 100, step = 1, minGap = 0, format = String, disabled }: {
  label: string;
  value: [number, number];
  onChange: (v: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  minGap?: number;
  format?: (v: number) => string;
  disabled?: boolean;
}) => {
  const labelId = useId();
  const [lo, hi] = value;
  const at = (v: number) => (max > min ? ((v - min) / (max - min)) * 100 : 0);
  const both = cx(RANGE, "pointer-events-none absolute inset-0 [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto");
  return (
    <div role="group" aria-labelledby={labelId} className="flex min-w-0 flex-col gap-1.5">
      <div className="flex items-center justify-between gap-3">
        <span id={labelId} className={LABEL}>
          {label}
        </span>
        <output className="text-sm tabular-nums text-text-main">{`${format(lo)} ~ ${format(hi)}`}</output>
      </div>
      <div className="relative h-5">
        <span aria-hidden className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-line-strong">
          <span className="absolute inset-y-0 rounded-full bg-primary" style={{ left: `${at(lo)}%`, width: `${Math.max(0, at(hi) - at(lo))}%` }} />
        </span>
        <input
          type="range"
          aria-label={`${label} 최솟값`}
          aria-valuetext={format(lo)}
          min={min}
          max={max}
          step={step}
          value={lo}
          disabled={disabled}
          onChange={(e) => onChange([Math.min(Number(e.target.value), hi - minGap), hi])}
          // 두 손잡이가 겹치면 위로 갈 수 있는 쪽을 위에 둔다 — 최솟값이 끝에 몰리면 최솟값 손잡이를 위로
          className={cx(both, lo > min + (max - min) / 2 ? "z-20" : "z-10")}
        />
        <input
          type="range"
          aria-label={`${label} 최댓값`}
          aria-valuetext={format(hi)}
          min={min}
          max={max}
          step={step}
          value={hi}
          disabled={disabled}
          onChange={(e) => onChange([lo, Math.max(Number(e.target.value), lo + minGap)])}
          className={cx(both, "z-10")}
        />
      </div>
    </div>
  );
};

export default RangeSlider;
