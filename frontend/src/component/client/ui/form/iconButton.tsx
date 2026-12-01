import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import Tooltip from "@/component/client/ui/overlay/tooltip";
import { cx, RING, CONTROL_H, TOUCH } from "@/component/client/ui/styles";

const SQUARE = { sm: `${CONTROL_H.sm} w-8`, md: `${CONTROL_H.md} w-10`, lg: `${CONTROL_H.lg} w-12` } as const;

const ICON_VARIANT = {
  ghost: "text-text-sub hover:bg-bg-hover hover:text-text-main",
  outline: "border border-line-strong bg-bg-card text-text-main hover:bg-bg-hover",
  danger: "text-error hover:bg-error/10",
} as const;

/**
 * 글 없이 아이콘만 있는 단추 — 이름(aria-label)을 꼭 받는다(타입이 막는다). 같은 이름이 툴팁으로 마우스 · 키보드 포커스 모두에서 뜬다(tooltip={false} 로 끈다, 설명으로 다시 읽지는 않는다).
 * 아이콘은 읽히지 않는다(aria-hidden). 휴대폰에서는 누르는 자리가 44px 로 넓어진다. 높이는 Button 과 같은 sm · md · lg.
 * 누른 결과(지웠음 · 복사했음)는 toast 등 글로 알린다. 뜻이 아이콘만으로 분명하지 않으면 글이 있는 Button 을 쓴다.
 * <IconButton aria-label="거래처 새로 고침" icon={<RotateCw size={16} />} onClick={reload} />
 */
const IconButton = forwardRef<
  HTMLButtonElement,
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label"> & { "aria-label": string; icon: ReactNode; size?: keyof typeof SQUARE; variant?: keyof typeof ICON_VARIANT; tooltip?: boolean }
>(({ "aria-label": label, icon, size = "md", variant = "ghost", tooltip = true, className, type = "button", ...p }, ref) => {
  const btn = (
    <button ref={ref} type={type} aria-label={label} className={cx("relative inline-flex shrink-0 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-45", SQUARE[size], ICON_VARIANT[variant], RING, TOUCH, className)} {...p}>
      <span aria-hidden className="flex">
        {icon}
      </span>
    </button>
  );
  // 툴팁 글은 이름과 같으니 설명으로 잇지 않는다(두 번 읽힘 방지). disabled 를 켜고 꺼도 감싼 모양이 그대로라 단추가 다시 만들어지지 않는다
  if (!tooltip) return btn;
  return (
    <Tooltip content={label} describe={false} disabled={!!p.disabled}>
      {btn}
    </Tooltip>
  );
});
IconButton.displayName = "IconButton";

export default IconButton;
