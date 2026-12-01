import { useId, useRef, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useOverlay } from "@/hooks/common/useOverlay";

/**
 * Drawer 컴포넌트 Props
 *
 * @property open      열림 여부
 * @property onClose   닫기 (Esc · 가림막 · 닫기 X)
 * @property title     패널 제목 — 패널의 이름(aria-labelledby)이 된다
 * @property children  본문 (넘치면 본문만 스크롤)
 * @property footer    아래에 붙는 단추 줄
 * @property width     최대 폭(px, 기본 480). 휴대폰에서는 화면 폭을 채운다
 * @property busy      처리 중이면 닫히지 않는다 (저장 도중에 패널이 사라져 결과를 못 보는 일을 막는다)
 */
interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
  busy?: boolean;
}

const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus";

/**
 * 목록을 둔 채 오른쪽에서 여는 상세 · 편집 패널
 *
 * - Modal 과 같은 동작: 포커스를 가두고 닫으면 연 자리로 돌려준다, Esc · 가림막 · 닫기(X)로 닫힌다
 * - 긴 편집 · 상세는 Modal 대신 Drawer. 짧은 확인 · 결정은 Modal
 * - 편집 패널은 저장 전까지 임시 값으로 두고, 바꾼 것이 있으면 닫기 전에 useUnsavedChanges 로 묻는다
 *
 * @example
 * ```tsx
 * <Drawer
 *   open={!!selected}
 *   onClose={() => setSelected(null)}
 *   title={selected?.name}
 *   footer={<><Button variant="sub2" onClick={close}>취소</Button><Button onClick={save}>저장</Button></>}
 * >
 *   …
 * </Drawer>
 * ```
 */
const Drawer = ({ open, onClose, title, children, footer, width = 480, busy = false }: DrawerProps) => {
  const close = busy ? undefined : onClose;
  const boxRef = useOverlay<HTMLDivElement>(open, close);
  const titleId = useId();
  // 가림막에서 누르기 시작했을 때만 닫는다 — 패널 안에서 글자를 끌어 고르다 가림막에서 손을 떼도 닫히지 않게 (Modal 과 같다)
  const downOnBackdrop = useRef(false);

  if (!open) return null;

  const handleBackdropDown = (e: MouseEvent<HTMLDivElement>) => {
    downOnBackdrop.current = e.target === e.currentTarget;
  };
  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (close && downOnBackdrop.current && e.target === e.currentTarget) close();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-40 flex justify-end bg-overlay/40"
      onMouseDown={handleBackdropDown}
      onClick={handleBackdropClick}
    >
      <div
        ref={boxRef}
        tabIndex={-1}
        role="dialog"
        aria-modal
        aria-labelledby={titleId}
        aria-busy={busy || undefined}
        style={{ maxWidth: width }}
        className="flex h-dvh w-full flex-col border-l border-line bg-bg-card text-text-main shadow-lg outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-5 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <h2 id={titleId} className="min-w-0 font-medium">
            {title}
          </h2>
          <button
            type="button"
            aria-label="닫기"
            disabled={busy}
            onClick={close}
            className={`shrink-0 rounded p-1 text-text-sub hover:bg-bg-hover disabled:opacity-40 ${RING}`}
          >
            <X className="h-5 w-5" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 text-sm">{children}</div>
        {footer && (
          <footer className="flex shrink-0 justify-end gap-2 border-t border-line px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
};

export default Drawer;
