import { useId, useRef, type MouseEvent, type Ref } from "react";
import { createPortal } from "react-dom";
import { useOverlay } from "@/hooks/common/useOverlay";
import Button from "@/component/client/ui/form/button";

type Size = "sm" | "md" | "lg";
type ButtonCount = 0 | 1 | 2;

interface ModalProps {
  open: boolean;
  onClose: () => void;

  title: string;
  description?: React.ReactNode;

  size?: Size;

  buttonCount?: ButtonCount;
  primaryText?: string;
  secondaryText?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;

  closeOnOverlay?: boolean;
  className?: string;
  bodyClassName?: string;

  icon?: React.ReactNode;

  primaryFull?: boolean;
  primaryDisabled?: boolean;
  primaryVariant?: "main" | "sub1" | "sub2" | "danger";
  /** 처리 중 — 기본 버튼이 돌고 눌리지 않는다. 오버레이 · Esc 로도 닫히지 않는다 */
  primaryLoading?: boolean;
  /** 기본 버튼 ref — 창이 열린 뒤 그 버튼으로 포커스를 옮길 때 */
  primaryRef?: Ref<HTMLButtonElement>;
  /** 바로 답해야 하는 알림 창(세션 만료 · 되돌릴 수 없는 삭제 확인) — role=alertdialog */
  alert?: boolean;
}

const Modal = ({
  open,
  onClose,
  title,
  description,
  size = "md",
  buttonCount = 2,
  primaryText = "확인",
  secondaryText = "취소",
  onPrimary,
  onSecondary,
  closeOnOverlay = true,
  className = "",
  bodyClassName = "",
  icon,
  primaryFull = false,
  primaryDisabled = false,
  primaryVariant = "main",
  primaryLoading = false,
  primaryRef,
  alert = false,
}: ModalProps) => {
  const sizeClass =
    size === "sm"
      ? "min-w-56 max-w-64"
      : size === "lg"
        ? "min-w-80 max-w-[32rem]"
        : "min-w-[361px] p-5";

  const mouseDownOnOverlay = useRef(false);

  // 포커스를 창 안에 가두고 Esc 로 닫으며, 닫히면 연 자리로 포커스를 돌려준다
  const boxRef = useOverlay<HTMLDivElement>(open, primaryLoading ? undefined : onClose);
  const titleId = useId();
  const descId = useId();

  if (!open) return null;

  const handleOverlayMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    mouseDownOnOverlay.current = e.target === e.currentTarget;
  };

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!closeOnOverlay || primaryLoading) return;
    if (mouseDownOnOverlay.current && e.target === e.currentTarget) onClose();
  };

  const handleContentClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const handlePrimary = () => {
    if (onPrimary) onPrimary();
    else onClose();
  };

  const handleSecondary = () => {
    if (onSecondary) onSecondary();
    else onClose();
  };

  // 화면 맨 위층(body)에 띄운다 — Drawer · FormModal 안에서 열어도 겹침 단계(design.md 2절)대로 그 위에 보이게
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-overlay/40"
      onMouseDown={handleOverlayMouseDown}
      onClick={handleOverlayClick}
    >
      <div
        className={`
          bg-bg-card rounded-lg shadow-lg
          ${sizeClass} p-4 py-2
          flex flex-col outline-none
          ${className}
        `}
        ref={boxRef}
        tabIndex={-1}
        role={alert ? "alertdialog" : "dialog"}
        aria-modal
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        onClick={handleContentClick}
      >
        <div
          className={`
            px-5 pt-5 pb-4
            flex flex-col items-center text-center gap-3
            ${bodyClassName}
          `}
        >
          {icon && <div>{icon}</div>}

          <h2 id={titleId} className="text-text-main font-medium">
            {title}
          </h2>

          {description && (
            <div id={descId} className="text-sm text-text-sub whitespace-pre-wrap w-full">
              {description}
            </div>
          )}

          {buttonCount > 0 && (
            <div className="mt-2 flex justify-center gap-5 w-full">
              <div className={buttonCount === 2 ? "flex-1" : ""}>
                <Button
                  full={buttonCount === 2 ? true : primaryFull}
                  variant={primaryVariant}
                  className="text-sm"
                  onClick={handlePrimary}
                  disabled={primaryDisabled}
                  loading={primaryLoading}
                  ref={primaryRef}
                >
                  {primaryText}
                </Button>
              </div>
              {buttonCount === 2 && (
                <div className="flex-1">
                  <Button
                    full
                    variant="sub1"
                    className="text-sm"
                    onClick={handleSecondary}
                    disabled={primaryLoading}
                  >
                    {secondaryText}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
