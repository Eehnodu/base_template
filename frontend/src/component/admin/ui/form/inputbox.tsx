import { useId, useState, type HTMLAttributes, type KeyboardEvent } from "react";

type Size = "sm" | "md" | "lg";

type InputType =
  | "text"
  | "password"
  | "email"
  | "number"
  | "tel"
  | "url"
  | "search";

interface InputBoxProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  type?: InputType;
  className?: string;
  size?: Size;
  disabled?: boolean;
  success?: boolean;
  error?: boolean;
  errorMessage?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onLeftIconClick?: () => void;
  onRightIconClick?: () => void;
  full?: boolean;
  width?: number; // ✅ 추가
  onBlur?: () => void;
  iconWidth?: number;
  /** 칸 id — ErrorSummary 가 이 id 로 칸에 포커스한다. 없으면 만든다 */
  id?: string;
  name?: string;
  /** 알맞은 자동 완성(username · current-password · new-password · one-time-code · email · tel) */
  autoComplete?: string;
  /** 숫자 칸은 numeric — 휴대폰에서 숫자 키보드 */
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
  /** 보이는 이름표가 없을 때 칸 이름 */
  "aria-label"?: string;
  /** 이름표 요소 id (보이는 이름표를 칸에 이을 때) */
  "aria-labelledby"?: string;
  /** 도움말 요소 id. 오류 문구는 저절로 이어진다 */
  "aria-describedby"?: string;
  /** onLeftIconClick · onRightIconClick 을 줄 때 아이콘 단추 이름 (예: "비밀번호 보기") */
  leftIconLabel?: string;
  rightIconLabel?: string;
}

const InputBox = ({
  value = "",
  onChange,
  placeholder = "입력하세요",
  type = "text",
  className = "",
  size = "md",
  disabled = false,
  success = false,
  error = false,
  errorMessage = "",
  leftIcon,
  rightIcon,
  onLeftIconClick,
  onRightIconClick,
  full = true,
  width,
  onBlur,
  iconWidth = 4,
  id,
  name,
  autoComplete,
  inputMode,
  required,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  leftIconLabel,
  rightIconLabel,
}: InputBoxProps) => {
  const [focused, setFocused] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const showError = error && !!errorMessage;
  const describedBy = [ariaDescribedBy, showError ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  // 아이콘에 클릭 처리가 있으면 키보드(Tab · Enter · Space)로도 누를 수 있는 단추로 만든다
  const iconButton = (handler?: () => void, label?: string) =>
    handler
      ? {
          role: "button",
          tabIndex: disabled ? -1 : 0,
          "aria-label": label,
          onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            e.preventDefault();
            handler();
          },
        }
      : {};

  const sizeStyles = {
    sm: {
      wrapper: "h-8 text-xs px-2 gap-1",
      input: "text-xs",
      icon: "w-3 h-3",
    },
    md: {
      wrapper: "h-10 text-sm px-3 gap-2",
      input: "text-sm",
      icon: `w-${iconWidth} h-4`,
    },
    lg: {
      wrapper: "h-12 text-base px-3 gap-3",
      input: "text-base",
      icon: "w-5 h-5",
    },
  }[size];

  const borderColor = (() => {
    if (error) return "border-error";
    if (success) return "border-success";
    if (focused) return "border-line-focus";
    return "border-input-border hover:border-line-strong";
  })();

  const widthStyle = full ? "w-full" : width ? undefined : "inline-flex";

  const baseBg = className.includes("bg-") ? "" : "bg-input-bg";

  return (
    <>
      <div
        className={`
        flex items-center rounded-md border
        transition-colors
        ${baseBg}
        ${widthStyle}
        ${sizeStyles.wrapper}
        ${borderColor}
        ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-text"}
        ${className}
        `}
        style={!full && width ? { width: `${width}px` } : undefined}
        onClick={() => !disabled && setFocused(true)}
      >
        {leftIcon && (
          <div
            className={`
          flex items-center justify-center
          ${sizeStyles.icon}
          leading-none shrink-0
          ${onLeftIconClick ? "cursor-pointer" : ""}
          `}
            onClick={onLeftIconClick}
            {...iconButton(onLeftIconClick, leftIconLabel)}
          >
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          autoComplete={autoComplete}
          inputMode={inputMode}
          required={required}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          className={`
          flex-1 min-w-0 outline-none bg-transparent text-text-main placeholder:text-text-placeholder
          ${sizeStyles.input}
          `}
        />

        {rightIcon && (
          <div
            className={`
            flex items-center justify-center
            ${sizeStyles.icon}
            leading-none shrink-0
            ${onRightIconClick ? "cursor-pointer" : ""}
            `}
            onClick={onRightIconClick}
            {...iconButton(onRightIconClick, rightIconLabel)}
          >
            {error ? (
              <div aria-hidden className="flex cursor-none rounded-full bg-error w-4 h-4 items-center justify-center text-bg">
                <span>!</span>
              </div>
            ) : (
              rightIcon
            )}
          </div>
        )}
      </div>
      {showError && (
        <span id={errorId} className="text-xs text-error">
          {errorMessage}
        </span>
      )}
    </>
  );
};

export default InputBox;
