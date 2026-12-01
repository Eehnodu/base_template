import { useEffect, useRef } from "react";

// 역할: 덮는 창(Modal · FormModal · Drawer)이 열린 동안의 공통 동작.
// admin · client 두 벌의 창이 같은 동작을 하도록 여기 한 곳에 둔다.

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** 지금 열린 덮는 창들. 맨 뒤가 맨 위 창이다 — Esc · Tab 은 맨 위 창만 받는다 */
const overlayStack: symbol[] = [];

/** 덮는 창이 하나라도 열려 있는지. 뒤 화면 단축키(SearchField 의 `/`)가 창 아래로 새지 않게 본다 */
export const isOverlayOpen = () => overlayStack.length > 0;

/**
 * 뒤 화면 스크롤 잠금 — 전역 개수로 센다. 첫 창이 열 때 잠그고 마지막 창이 닫을 때만 푼다.
 * 창마다 따로 잠그고 풀면 겹친 창이 닫히는 순서에 따라 잠금이 먼저 풀리거나 남는다
 */
let scrollLocks = 0;
let savedOverflow = "";
const lockScroll = () => {
  if (scrollLocks === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  scrollLocks += 1;
};
const unlockScroll = () => {
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (scrollLocks === 0) document.body.style.overflow = savedOverflow;
};

/** 상자 안에서 Tab 으로 갈 수 있는 요소 (보이는 것만) */
export const focusablesIn = (box: HTMLElement | null) =>
  [...(box?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter(
    (el) => el.offsetParent !== null && !el.closest("[inert]"), // inert 안(LoadingOverlay 가 막은 영역 등)은 Tab 이 못 들어간다
  );

/**
 * 덮는 창 공통 동작
 *
 * - 열리면 뒤 화면 스크롤을 잠그고, 포커스를 창 상자로 옮긴다
 * - Tab 은 창 안에서만 돈다. 창이 겹치면 맨 위 창만 Esc · Tab 을 받는다
 * - onClose 를 주면 Esc 로 닫는다. 창 안의 고르기 목록이 먼저 Esc 를 쓰면(defaultPrevented) 닫지 않는다
 * - 닫히면 포커스를 연 자리로 돌려준다
 *
 * @example
 * ```tsx
 * const boxRef = useOverlay<HTMLDivElement>(open, busy ? undefined : onClose);
 * <div ref={boxRef} tabIndex={-1} role="dialog" aria-modal aria-labelledby={titleId}>…</div>
 * ```
 */
export const useOverlay = <E extends HTMLElement>(
  open: boolean,
  onClose?: () => void,
) => {
  const ref = useRef<E>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // 돌아갈 자리는 창이 열리는 그리기 단계에서 잡는다. effect 때는 창 안 autoFocus 칸이 이미 포커스를 가져간 뒤다
  const backRef = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);
  if (open && !wasOpen.current && typeof document !== "undefined") {
    backRef.current = document.activeElement as HTMLElement | null;
  }
  wasOpen.current = open;

  useEffect(() => {
    if (!open) return;
    const back = backRef.current;
    lockScroll();

    const box = ref.current;
    if (box && !box.contains(document.activeElement)) {
      box.focus({ preventScroll: true });
    }

    const me = Symbol("overlay");
    overlayStack.push(me);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (overlayStack[overlayStack.length - 1] !== me) return;
      if (e.key === "Escape" && !e.defaultPrevented && closeRef.current) {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !box || e.defaultPrevented) return;
      // 창 위에 따로 띄운 패널(Popover · DropdownMenu, data-float)의 Tab 은 그 패널이 맡는다
      const target = e.target as Element | null;
      if (!box.contains(target) && target?.closest?.("[data-float]")) return;

      const items = focusablesIn(box);
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && (i === -1 || i === items.length - 1)) {
        e.preventDefault();
        items[0].focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      overlayStack.splice(overlayStack.indexOf(me), 1);
      unlockScroll();
      if (back && document.contains(back)) back.focus({ preventScroll: true });
    };
  }, [open]);

  return ref;
};
