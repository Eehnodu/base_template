import { useState } from "react";

type ToggleSize = "sm" | "md" | "lg";

interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: ToggleSize;
  disabled?: boolean;
  className?: string;
  /** 글 없는 스위치는 이름을 꼭 준다 (aria-label 또는 이름표 id 를 aria-labelledby 로) */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  id?: string;
}

const Toggle = ({
  checked,
  defaultChecked = false,
  onChange,
  size = "md",
  disabled = false,
  className = "",
  ...props
}: ToggleProps) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internalChecked;

  const sizes: Record<ToggleSize, string> = {
    sm: "w-8 h-4",
    md: "w-10 h-5",
    lg: "w-12 h-6",
  };

  const circleSizes: Record<ToggleSize, string> = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const handleClick = () => {
    if (disabled) return;
    if (!isControlled) setInternalChecked(!isOn);
    onChange?.(!isOn);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      disabled={disabled}
      onClick={handleClick}
      className={`
        relative flex items-center rounded-full transition-colors
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus
        ${sizes[size]}
        ${isOn ? "bg-primary" : "bg-line-strong"}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
      {...props}
    >
      <span
        className={`
          absolute bg-white rounded-full transition-transform
          ${circleSizes[size]}
          ${isOn ? "translate-x-full" : "translate-x-0"}
          ml-1
        `}
      />
    </button>
  );
};

export default Toggle;
