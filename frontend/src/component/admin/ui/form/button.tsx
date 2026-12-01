import {
  ButtonHTMLAttributes,
  ReactNode,
  ReactElement,
  Ref,
  cloneElement,
  isValidElement,
} from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "main" | "sub1" | "sub2" | "danger";
  size?: "sm" | "md" | "lg";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  full?: boolean;
  className?: string;
  /** 처리 중 — 누를 수 없고(aria-busy) 왼쪽 아이콘 자리에 도는 표시. 단추 폭은 그대로 */
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

const Button = ({
  children,
  variant = "main",
  size = "md",
  leftIcon = null,
  rightIcon = null,
  full = false,
  className = "",
  disabled: disabledProp,
  loading = false,
  ref,
  ...props
}: ButtonProps) => {
  // 모양(흐림)은 disabled 일 때만 — 처리 중(loading)은 색을 그대로 두고 누르기만 막는다
  const disabled = disabledProp;
  const base =
    "relative inline-flex shrink-0 items-center justify-center rounded-lg transition-colors";

  const width = full ? "w-full" : "w-max min-w-fit";

  const variants = {
    main: disabled
      ? "bg-main-active text-text-inverse/40 cursor-not-allowed"
      : "bg-main hover:bg-main-hover active:bg-main-active text-text-inverse",

    sub1: disabled
      ? "bg-sub1-active text-white/40 cursor-not-allowed"
      : "bg-sub1 hover:bg-sub1-hover active:bg-sub1-active text-white",

    sub2: disabled
      ? "border border-line-strong bg-sub2-active text-black/30 cursor-not-allowed"
      : "border border-line-strong bg-sub2 hover:bg-sub2-hover active:bg-sub2-active text-black",

    danger: disabled
      ? "bg-error/40 text-text-inverse/60 cursor-not-allowed"
      : "bg-error hover:bg-error/90 active:bg-error/80 text-text-inverse",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm gap-1.5",
    md: "px-4 py-2 text-base gap-2",
    lg: "px-5 py-2.5 text-lg gap-2.5",
  };

  // ✅ 버튼 size에 따라 아이콘 크기 클래스
  const iconSizeClassMap: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "w-4 h-4", // 16px
    md: "w-5 h-5", // 20px
    lg: "w-6 h-6", // 24px
  };

  const iconSizeClass = iconSizeClassMap[size];

  const renderIcon = (icon: ReactNode) => {
    if (!icon || !isValidElement(icon)) return null;

    const element = icon as ReactElement<{ className?: string }>;
    const mergedClassName = [iconSizeClass, element.props.className]
      .filter(Boolean)
      .join(" ");

    // 기존 아이콘에 className이 있어도 합쳐서 넘겨줌
    return cloneElement(element, {
      className: mergedClassName,
    });
  };

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`
        ${base}
        ${width}
        ${variants[variant]}
        ${sizes[size]}
        ${disabled ? "opacity-60 pointer-events-none" : ""}
        ${loading ? "pointer-events-none" : ""}
        ${className}
      `}
      {...props}
    >
      {/* 처리 중에는 내용을 투명하게(opacity-0 — 접근 이름은 남는다) 두어 폭을 그대로 잡고, 가운데에 스피너를 겹쳐 그린다 */}
      <span className={`inline-flex items-center gap-[inherit] ${loading ? "opacity-0" : ""}`}>
        {leftIcon && <span className="flex items-center">{renderIcon(leftIcon)}</span>}
        {children}
        {rightIcon && <span className="flex items-center">{renderIcon(rightIcon)}</span>}
      </span>
      {loading && (
        <span aria-hidden className="absolute inset-0 flex items-center justify-center">
          <span
            className={`${iconSizeClass} animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none`}
          />
        </span>
      )}
    </button>
  );
};

export default Button;
