import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { chain, mergeRefs, refOf, useFloating } from "@/hooks/common/useFloating";
import { focusablesIn } from "@/hooks/common/useOverlay";

/**
 * Popover 컴포넌트 Props
 *
 * @property trigger   패널을 여는 단추 (요소 하나)
 * @property title     패널 제목 — 패널(role=dialog)의 이름이 된다
 * @property children  패널 내용. 함수면 닫기 함수를 받는다
 * @property align     "start"(단추 왼쪽 끝에 맞춤, 기본) | "end"(오른쪽 끝에 맞춤)
 * @property width     패널 폭(px, 기본 288)
 */
interface PopoverProps {
  trigger: ReactElement;
  title: string;
  children: ReactNode | ((close: () => void) => ReactNode);
  align?: "start" | "end";
  width?: number;
}

const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus";

/**
 * 단추 옆에 뜨는 작은 패널 (설명 · 링크 · 간단한 설정)
 *
 * - 모달이 아니다. 뒤 화면은 그대로 쓸 수 있다
 * - 열리면 패널로 포커스가 가고, Esc · 닫기(X)로 닫으면 단추로 돌아온다. 바깥을 누르면 닫힌다
 * - 패널 끝에서 Tab 을 누르면 닫고 단추로 돌아온다
 * - 꼭 답을 받아야 하면 Modal, 긴 입력이면 Drawer
 *
 * @example
 * ```tsx
 * <Popover title="보기 설정" trigger={<Button variant="sub2" size="sm">보기</Button>}>
 *   {(close) => <Checkbox label="삭제한 항목 보기" checked={showDeleted} onChange={setShowDeleted} />}
 * </Popover>
 * ```
 */
const Popover = ({ trigger, title, children, align = "start", width = 288 }: PopoverProps) => {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const id = useId();
  const titleId = useId();
  const { style, placed } = useFloating(open, anchor, pop, () => setOpen(false), { align });

  const closeBack = () => {
    setOpen(false);
    anchor.current?.focus();
  };

  useEffect(() => {
    if (open && placed) pop.current?.focus({ preventScroll: true });
  }, [open, placed]);

  useEffect(() => {
    if (!open) return;
    // document 에서 받아 Esc 를 썼다고 표시한다 — 감싼 Modal(window 에서 받음)이 같이 닫히지 않게
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      setOpen(false);
      anchor.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handlePanelKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const items = focusablesIn(pop.current);
    const i = items.indexOf(document.activeElement as HTMLElement);
    if ((e.shiftKey && i <= 0) || (!e.shiftKey && (i === items.length - 1 || !items.length))) {
      e.preventDefault();
      closeBack();
    }
  };

  const t = trigger as ReactElement<Record<string, unknown>>;

  return (
    <>
      {cloneElement(t, {
        ref: mergeRefs<HTMLElement>(refOf(t), anchor),
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-controls": open ? id : undefined,
        onClick: chain(t.props.onClick, () => setOpen((o) => !o)),
      })}
      {open &&
        createPortal(
          <div
            ref={pop}
            id={id}
            data-float=""
            role="dialog"
            aria-labelledby={titleId}
            tabIndex={-1}
            style={{ ...style, width }}
            onKeyDown={handlePanelKeyDown}
            // 포털이어도 React 이벤트는 단추 쪽 부모(표 줄 onRowClick 등)로 번진다
            onClick={(e) => e.stopPropagation()}
            className="fixed z-60 max-w-[calc(100vw-16px)] overflow-auto rounded-lg border border-line bg-surface-raised p-4 text-sm text-text-main shadow-lg outline-none"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <h2 id={titleId} className="min-w-0 text-sm font-semibold">
                {title}
              </h2>
              <button
                type="button"
                aria-label="닫기"
                onClick={closeBack}
                className={`-mr-1 shrink-0 rounded p-1 text-text-sub hover:bg-bg-hover ${RING}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {typeof children === "function" ? children(closeBack) : children}
          </div>,
          document.body,
        )}
    </>
  );
};

export default Popover;
