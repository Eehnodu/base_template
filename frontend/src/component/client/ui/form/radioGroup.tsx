import { useId, type ReactNode } from "react";
import RequiredMark from "@/component/client/ui/form/requiredMark";
import { cx, RING, LABEL, UNDER } from "@/component/client/ui/styles";

/**
 * 보기 2 ~ 5개 가운데 하나를 고르는 묶음(라디오). 보기가 모두 보여야 고르기 쉬울 때 — 6개 이상이면 SelectBox. 보기 하나만 켜고 끄면 Checkbox · Toggle.
 * fieldset · legend 로 묶어 질문과 함께 읽히고, 기본 radio 라 화살표로 옮기며 Tab 은 묶음을 한 번에 지나간다. 고른 것은 채워진 동그라미로 보인다(색만이 아님).
 * variant="card" 는 보기마다 설명이 붙는 큰 고르기(요금제 · 배송 방법) — 카드 전체가 눌린다.
 * <RadioGroup legend="배송 방법" value={ship} onChange={setShip} options={[{ value: "parcel", label: "택배" }, { value: "pickup", label: "방문 수령", desc: "평일 10 ~ 18시" }]} />
 */
const RadioGroup = <T extends string>({ legend, value, onChange, options, name, variant = "list", direction = "vertical", disabled, required, error, hideLegend }: {
  legend: string;
  value: T | "";
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode; desc?: ReactNode; disabled?: boolean }[];
  /** 같은 화면의 다른 라디오 묶음과 겹치지 않는 이름 — 없으면 저절로 */
  name?: string;
  variant?: "list" | "card";
  direction?: "vertical" | "horizontal";
  disabled?: boolean;
  required?: boolean;
  error?: string;
  /** 화면에 이미 제목이 있을 때 legend 를 눈에서만 숨긴다(읽기 프로그램은 읽는다) */
  hideLegend?: boolean;
}) => {
  const auto = useId();
  const errId = useId();
  const nm = name ?? auto;
  const card = variant === "card";
  return (
    <fieldset disabled={disabled} aria-invalid={error ? true : undefined} className="relative min-w-0">
      <legend className={cx(LABEL, "mb-2", hideLegend && "sr-only")}>
        {legend}
        {required && <RequiredMark />}
      </legend>
      <div className={cx("flex", direction === "horizontal" ? "flex-row flex-wrap gap-x-5 gap-y-2" : "flex-col", card ? "gap-2" : direction === "vertical" && "gap-1")}>
        {options.map((o) => {
          const on = o.value === value;
          const descId = `${auto}-${o.value}-d`;
          return (
            <label
              key={o.value}
              className={cx(
                "flex items-start gap-2.5 text-sm text-text-main",
                o.disabled || disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
                card ? cx("rounded border px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-line-focus has-[:focus-visible]:ring-offset-0", on ? "border-primary bg-bg-card [background-image:linear-gradient(rgb(var(--primary)/0.08),rgb(var(--primary)/0.08))]" : "border-line-strong bg-bg-card hover:bg-bg-hover") : "min-h-9 py-1.5",
              )}
            >
              <input
                type="radio"
                name={nm}
                value={o.value}
                checked={on}
                disabled={o.disabled}
                required={required}
                aria-labelledby={`${auto}-${o.value}-l`}
                aria-describedby={[o.desc ? descId : "", error ? errId : ""].filter(Boolean).join(" ") || undefined}
                onChange={() => onChange(o.value)}
                className={cx("mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--primary))]", !card && RING)}
              />
              <span className="flex min-w-0 flex-col gap-0.5">
                {/* 이름은 보기 글만 — 설명은 aria-describedby 로 한 번만 읽힌다 */}
                <span id={`${auto}-${o.value}-l`} className={cx(card && "font-semibold")}>
                  {o.label}
                </span>
                {o.desc && (
                  <span id={descId} className="text-xs text-text-sub">
                    {o.desc}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      <span id={errId} aria-live="polite" className={cx(UNDER, "text-error")}>
        {error}
      </span>
    </fieldset>
  );
};

export default RadioGroup;
