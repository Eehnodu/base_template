import SelectBox from "@/component/client/ui/form/selectBox";
import RequiredMark from "@/component/client/ui/form/requiredMark";
import { cx, LABEL } from "@/component/client/ui/styles";
import { pad2 } from "@/utils/format/ymd";

const HOUR_WORD = (h: number) => `${h < 12 ? "오전" : "오후"} ${h % 12 || 12}시`;

/**
 * 시 · 분 고르기 — SelectBox 두 개를 fieldset · legend 로 묶는다(칸 이름 '시' · '분'). 고를 수 있는 값만 보이므로(min · max · minuteStep) 오류 글이 필요 없다.
 * 값은 "HH:mm"(24시, 비면 ""). 고른 시간은 옆에 "오후 2시 30분" 문장으로 다시 보인다.
 * <TimePicker legend="방문 시간" value={t} onChange={setT} min="09:00" max="18:00" minuteStep={30} />
 */
const TimePicker = ({ legend, value, onChange, minuteStep = 10, min = "00:00", max = "23:59", disabled, required, hideLegend }: {
  legend: string;
  value: string;
  onChange: (v: string) => void;
  minuteStep?: number;
  min?: string;
  max?: string;
  disabled?: boolean;
  required?: boolean;
  hideLegend?: boolean;
}) => {
  const [h, m] = /^\d{2}:\d{2}$/.test(value) ? value.split(":").map(Number) : [NaN, NaN];
  const ok = (hh: number, mm: number) => {
    const s = `${pad2(hh)}:${pad2(mm)}`;
    return s >= min && s <= max;
  };
  // 1 미만 · 소수 · NaN 은 1분으로 — 0 이면 목록이 끝없이 늘어난다
  const stepMin = Math.max(1, Math.floor(minuteStep) || 1);
  const minutes = Array.from({ length: Math.ceil(60 / stepMin) }, (_, i) => i * stepMin).filter((mm) => mm < 60);
  const hours = Array.from({ length: 24 }, (_, i) => i).filter((hh) => minutes.some((mm) => ok(hh, mm)));
  const mins = Number.isNaN(h) ? minutes : minutes.filter((mm) => ok(h, mm));
  const pickHour = (hh: number) => {
    const keep = !Number.isNaN(m) && ok(hh, m) ? m : minutes.find((mm) => ok(hh, mm)) ?? 0;
    onChange(`${pad2(hh)}:${pad2(keep)}`);
  };
  return (
    <fieldset disabled={disabled} className="min-w-0">
      <legend className={cx(LABEL, "mb-1.5", hideLegend && "sr-only")}>
        {legend}
        {required && <RequiredMark />}
      </legend>
      <div className="flex flex-wrap items-center gap-2">
        <div className="w-28">
          <SelectBox
            aria-label="시"
            placeholder="시"
            disabled={disabled}
            value={Number.isNaN(h) ? null : String(h)}
            onChange={(v) => pickHour(Number(v))}
            options={hours.map((hh) => ({ label: `${pad2(hh)}시`, value: String(hh) }))}
          />
        </div>
        <div className="w-28">
          <SelectBox
            aria-label="분"
            placeholder="분"
            disabled={disabled || Number.isNaN(h)}
            value={Number.isNaN(m) ? null : String(m)}
            onChange={(v) => !Number.isNaN(h) && onChange(`${pad2(h)}:${pad2(Number(v))}`)}
            options={mins.map((mm) => ({ label: `${pad2(mm)}분`, value: String(mm) }))}
          />
        </div>
        <span aria-live="polite" className="text-sm tabular-nums text-text-sub">
          {Number.isNaN(h) ? "" : `${HOUR_WORD(h)} ${m ? `${m}분` : ""}`.trim()}
        </span>
      </div>
    </fieldset>
  );
};

export default TimePicker;
