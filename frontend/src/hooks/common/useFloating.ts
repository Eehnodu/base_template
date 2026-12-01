import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type RefObject,
} from "react";

// 역할: 단추 옆에 띄우는 패널(Tooltip · Popover · DropdownMenu · MultiSelect)의 자리 잡기와 닫기.
// admin · client 두 벌이 같은 동작을 하도록 여기 한 곳에 둔다.

type FloatPos = { left: number; top?: number; bottom?: number; maxHeight: number };

/** 바닥 · 위 여백 */
const EDGE = 8;
/** 단추와 패널 사이 */
const GAP = 6;

/**
 * 패널 자리 잡기
 *
 * - 그린 뒤 크기를 재서 단추 아래(모자라면 위)에 둔다. 좌우는 화면 8px 안
 * - align="end" 면 패널 오른쪽 끝을 단추 오른쪽 끝에 맞춘다. matchWidth 면 단추 폭과 같게
 * - 바깥을 누르면 onClose, 바깥 스크롤 · 창 크기 변경이면 자리를 다시 잡는다
 * - 재기 전에는 보이지 않게(visibility) 두고 placed 가 참이 된 뒤에 포커스를 옮긴다 (숨은 요소는 포커스를 못 받는다)
 */
export const useFloating = (
  open: boolean,
  anchor: RefObject<HTMLElement | null>,
  pop: RefObject<HTMLElement | null>,
  onClose: () => void,
  { align = "start", matchWidth = false }: { align?: "start" | "end"; matchWidth?: boolean } = {},
) => {
  const [pos, setPos] = useState<FloatPos | null>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);

  const place = () => {
    const a = anchor.current;
    const p = pop.current;
    if (!a || !p) return;
    const r = a.getBoundingClientRect();
    const w = matchWidth ? r.width : p.offsetWidth;
    const h = p.offsetHeight;
    const below = window.innerHeight - r.bottom - EDGE - GAP;
    const above = r.top - EDGE - GAP;
    const left = Math.max(
      EDGE,
      Math.min(align === "end" ? r.right - w : r.left, window.innerWidth - w - EDGE),
    );
    if (matchWidth) setWidth(r.width);
    setPos(
      h > below && above > below
        ? { left, bottom: window.innerHeight - r.top + GAP, maxHeight: above }
        : { left, top: r.bottom + GAP, maxHeight: Math.max(below, 120) },
    );
  };

  const handlers = useRef({ place, onClose });
  handlers.current = { place, onClose };

  useLayoutEffect(() => {
    if (open) handlers.current.place();
    else setPos(null);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const isInside = (t: EventTarget | null) =>
      t instanceof Node && [anchor.current, pop.current].some((el) => el?.contains(t));
    const handleDown = (e: MouseEvent) => {
      if (!isInside(e.target)) handlers.current.onClose();
    };
    const handleFollow = (e: Event) => {
      if (!isInside(e.target)) handlers.current.place();
    };
    document.addEventListener("mousedown", handleDown);
    window.addEventListener("scroll", handleFollow, true);
    window.addEventListener("resize", handleFollow);
    return () => {
      document.removeEventListener("mousedown", handleDown);
      window.removeEventListener("scroll", handleFollow, true);
      window.removeEventListener("resize", handleFollow);
    };
  }, [open, anchor, pop]);

  const style: CSSProperties = pos
    ? { left: pos.left, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxHeight, width }
    : { left: 0, top: 0, visibility: "hidden", width };

  return { style, placed: !!pos };
};

/** ref 여럿을 하나로 — 자식이 원래 가진 ref 와 부품의 ref 를 함께 채운다 (cloneElement 가 자식 ref 를 덮지 않게) */
export const mergeRefs =
  <T>(...refs: unknown[]) =>
  (el: T | null) => {
    for (const r of refs) {
      if (typeof r === "function") r(el);
      else if (r && typeof r === "object") (r as { current: T | null }).current = el;
    }
  };

/** 요소가 가진 ref (React 19 는 props.ref) */
export const refOf = (el: ReactElement) => (el.props as { ref?: unknown }).ref;

/** 이벤트 처리 두 개를 잇는다 — 자식이 원래 가진 처리(original)를 먼저, 부품의 처리(added)를 뒤에 */
export const chain =
  <E>(original: unknown, added: (e: E) => void) =>
  (e: E) => {
    if (typeof original === "function") original(e);
    added(e);
  };
