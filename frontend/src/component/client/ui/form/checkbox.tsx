import { useEffect, useRef } from "react";

type Size = "sm" | "md" | "lg";

interface CheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: Size;
  className?: string;
  /** 일부만 골랐을 때 (표 머리 칸 '모두 선택') */
  indeterminate?: boolean;
  /** 보이는 label 이 없을 때 이름 (줄마다 대상을 넣는다: "공지 3 선택") */
  "aria-label"?: string;
  id?: string;
}

const Checkbox = ({
  label = "",
  checked = false,
  onChange,
  disabled = false,
  size = "md",
  className = "",
  indeterminate = false,
  "aria-label": ariaLabel,
  id,
}: CheckboxProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // indeterminate 는 HTML 속성이 없어 DOM 에 직접 건다
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const sizeStyles = {
    sm: { box: "w-3 h-3", text: "text-xs", gap: "gap-1.5" },
    md: { box: "w-4 h-4", text: "text-sm", gap: "gap-2" },
    lg: { box: "w-5 h-5", text: "text-base", gap: "gap-2.5" },
  }[size];

  const handleChange = () => {
    if (disabled) return;
    onChange?.(!checked);
  };

  return (
    <label
      className={`
        inline-flex items-center select-none
        ${sizeStyles.gap}
        ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
    >
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        aria-label={ariaLabel}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        className={`
          ${sizeStyles.box}
          accent-primary
          border-line-strong rounded
        `}
      />

      {label && <span className={sizeStyles.text}>{label}</span>}
    </label>
  );
};

export default Checkbox;
