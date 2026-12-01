import { type ReactNode } from "react";
import { cx, RING, CONTROL_H, TOUCH } from "@/component/client/ui/styles";

/**
 * 켜고 끄는 단추(굵게 · 고정 · 즐겨찾기 거르기) — aria-pressed 로 눌림을 알리고 이름은 바꾸지 않는다. 눌리면 주 색으로 채워진다(배경 대비).
 * 아이콘만이면 aria-label 을 준다. 설정을 켜고 끄는 것은 Toggle(스위치), 여럿 중 하나는 RadioGroup. 관련 단추 여럿은 Toolbar 로 묶는다.
 * <ToggleButton pressed={pinned} onChange={setPinned} icon={<Pin size={16} />}>고정</ToggleButton>
 */
const ToggleButton = ({ pressed, onChange, children, icon, size = "md", disabled, "aria-label": ariaLabel }: {
  pressed: boolean;
  onChange: (v: boolean) => void;
  children?: ReactNode;
  icon?: ReactNode;
  size?: "sm" | "md";
  disabled?: boolean;
  "aria-label"?: string;
}) => {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!pressed)}
      className={cx(
        "relative inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45",
        CONTROL_H[size],
        children ? "px-3" : size === "sm" ? "w-8" : "w-10",
        pressed ? "border-primary bg-primary text-text-inverse" : "border-line-strong bg-bg-card text-text-main hover:bg-bg-hover",
        RING,
        TOUCH,
      )}
    >
      {icon && (
        <span aria-hidden className="flex">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
};

export default ToggleButton;
