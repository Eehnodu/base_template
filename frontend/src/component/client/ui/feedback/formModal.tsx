import { useId, useRef, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useOverlay } from "@/hooks/common/useOverlay";
import { X } from "lucide-react";
import Button from "@/component/client/ui/form/button";

type Size = "sm" | "md" | "lg";
type HeaderType = "center" | "left" | "none";
type FooterType = 0 | 1 | 2;
type FooterAlign = "left" | "center" | "right";

interface FormModalProps {
  open: boolean;
  onClose: () => void;

  headerType?: HeaderType;
  title?: string;
  description?: string;

  children?: ReactNode;
  size?: Size;
  className?: string;
  bodyClassName?: string;

  footerType?: FooterType;
  footerAlign?: FooterAlign;
  primaryText?: string;
  secondaryText?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  primaryDisabled?: boolean;
  footerLeft?: ReactNode;

  closeOnOverlay?: boolean;
  showCloseIcon?: boolean;
}

const FormModal = ({
  open,
  onClose,
  headerType = "center",
  title,
  description,
  children,
  size = "md",
  className = "",
  bodyClassName = "",
  footerType = 2,
  footerAlign = "right",
  primaryText = "확인",
  secondaryText = "취소",
  onPrimary,
  onSecondary,
  primaryDisabled = false,
  footerLeft,
  closeOnOverlay = true,
  showCloseIcon = true,
}: FormModalProps) => {
  const sizeClass =
    size === "sm" ? "max-w-sm" : size === "lg" ? "max-w-lg" : "max-w-md";

  const footerJustify =
    footerAlign === "left"
      ? "justify-start"
      : footerAlign === "center"
        ? "justify-center"
        : "justify-end";

  const mouseDownOnOverlay = useRef(false);

  // 포커스를 창 안에 가두고 Esc 로 닫으며, 닫히면 연 자리로 포커스를 돌려준다
  const boxRef = useOverlay<HTMLDivElement>(open, onClose);
  const titleId = useId();

  if (!open) return null;

  const handleOverlayMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    mouseDownOnOverlay.current = e.target === e.currentTarget;
  };

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!closeOnOverlay) return;
    if (mouseDownOnOverlay.current && e.target === e.currentTarget) onClose();
  };

  const handleContentClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const handlePrimary = () => {
    if (onPrimary) onPrimary();
  };

  const handleSecondary = () => {
    if (onSecondary) onSecondary();
    else onClose();
  };

  const showHeader = headerType !== "none" || showCloseIcon;

  const headerAlignClass =
    headerType === "center"
      ? "items-center text-center"
      : "items-start text-left";

  // 화면 맨 위층(body)에 띄운다 — Drawer · FormModal 안에서 열어도 겹침 단계(design.md 2절)대로 그 위에 보이게
  return createPortal(
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-overlay/30"
      onMouseDown={handleOverlayMouseDown}
      onClick={handleOverlayClick}
    >
      <div
        className={`
          bg-bg-card rounded-lg shadow-lg
          w-full ${sizeClass} mx-4
          max-h-[90dvh] flex flex-col outline-none
          ${className}
        `}
        ref={boxRef}
        tabIndex={-1}
        role="dialog"
        aria-modal
        aria-labelledby={title && headerType !== "none" ? titleId : undefined}
        aria-label={title && headerType === "none" ? title : undefined}
        onClick={handleContentClick}
      >
        {showHeader && (
          <div
            className={`
              relative flex w-full
              ${headerType === "none" ? "p-2" : "px-4 py-3 border-b border-line"}
              ${headerAlignClass}
            `}
          >
            {headerType !== "none" && (
              <div className="flex-1 pr-6">
                {title && (
                  <h2 id={titleId} className="text-base font-medium text-text-main">
                    {title}
                  </h2>
                )}
                {description && (
                  <div className="text-xs text-text-sub">{description}</div>
                )}
              </div>
            )}

            {showCloseIcon && (
              <button
                type="button"
                aria-label="닫기"
                onClick={onClose}
                className="
                  absolute top-2 right-2
                  p-1 rounded hover:bg-bg-hover
                "
              >
                <X className="w-4 h-4 text-text-sub" />
              </button>
            )}
          </div>
        )}

        <div
          className={`
            flex-1 min-h-0 px-4 py-3 overflow-auto
            ${bodyClassName}
          `}
        >
          {children}
        </div>

        {footerType !== 0 && (
          <div
            className={`
              px-4 py-3 border-t border-line flex gap-2 items-center
              ${footerLeft ? "justify-between" : footerJustify}
            `}
          >
            {footerLeft && <div>{footerLeft}</div>}
            <div className="flex gap-2 ml-auto">
              {footerType === 1 && (
                <Button variant="main" size="sm" onClick={handlePrimary} disabled={primaryDisabled}>
                  {primaryText}
                </Button>
              )}
              {footerType === 2 && (
                <>
                  <Button variant="sub2" size="sm" onClick={handleSecondary}>
                    {secondaryText}
                  </Button>
                  <Button variant="main" size="sm" onClick={handlePrimary} disabled={primaryDisabled}>
                    {primaryText}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
};

export default FormModal;
