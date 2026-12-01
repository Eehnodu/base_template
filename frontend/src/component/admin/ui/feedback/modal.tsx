import { useId, useRef, type MouseEvent, type Ref } from "react";
import { createPortal } from "react-dom";
import { useOverlay } from "@/hooks/common/useOverlay";
import Button from "@/component/admin/ui/form/button";

/**
 * 모달 크기 타입
 */
type Size = "sm" | "md" | "lg";

/**
 * 버튼 개수 타입
 * - 0: 버튼 없음
 * - 1: 기본 버튼 한 개
 * - 2: 보조 + 기본 버튼 두 개
 */
type ButtonCount = 0 | 1 | 2;

/**
 * 기본 알럿/확인용 Modal 컴포넌트 Props
 *
 * @property open            모달 열림 여부
 * @property onClose         모달 닫기 핸들러
 *
 * @property title           제목(필수)
 * @property description     설명(선택)
 *
 * @property size            모달 크기(sm/md/lg)
 *
 * @property buttonCount     버튼 개수 (0/1/2)
 * @property primaryText     기본(확인) 버튼 텍스트
 * @property secondaryText   보조(취소) 버튼 텍스트
 * @property onPrimary       기본 버튼 클릭 시 호출
 * @property onSecondary     보조 버튼 클릭 시 호출
 *
 * @property closeOnOverlay  오버레이 클릭 시 닫을지 여부
 * @property className       모달 컨테이너에 추가할 클래스
 * @property bodyClassName   내용 래퍼에 추가할 클래스
 */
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

/**
 * 단순 확인/취소 타입의 기본 Modal 컴포넌트
 *
 * - 제목 + 설명 + 버튼 한 줄 구성
 * - ESC / 오버레이 클릭으로 닫기 지원
 * - 버튼 개수(0/1/2) 및 텍스트 커스터마이징 가능
 *
 * @example 기본 사용
 * ```tsx
 * <Modal
 *   open={open}
 *   onClose={handleClose}
 *   title="저장하시겠습니까?"
 *   description="변경 사항이 적용됩니다."
 * />
 * ```
 *
 * @example 버튼 한 개만
 * ```tsx
 * <Modal
 *   open={open}
 *   onClose={handleClose}
 *   title="완료되었습니다."
 *   buttonCount={1}
 *   primaryText="확인"
 * />
 * ```
 */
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
          bg-bg-card text-text-main rounded-lg shadow-lg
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
        {/* title / description / button 한 컬럼으로 */}
        <div
          className={`
            px-5 pt-5 pb-4
            flex flex-col items-center text-center gap-3
            ${bodyClassName}
          `}
        >
          {icon && <div>{icon}</div>}
          {/* Title */}
          <h2 id={titleId} className="text-text-main font-medium">
            {title}
          </h2>

          {/* Description */}
          {description && (
            <div id={descId} className="text-sm text-text-sub whitespace-pre-wrap w-full">
              {description}
            </div>
          )}

          {/* Buttons */}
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
