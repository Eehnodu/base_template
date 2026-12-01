import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { chain, mergeRefs, refOf, useFloating } from "@/hooks/common/useFloating";

/**
 * Tooltip 컴포넌트 Props
 *
 * @property content   말풍선 내용 (짧은 설명)
 * @property children  말풍선을 붙일 요소 하나 (button · span 또는 ref 를 넘기는 부품)
 * @property describe  말풍선을 설명(aria-describedby)으로 이을지 (기본 true). 말풍선 글이 요소 이름(aria-label)과 같으면 false — 같은 글을 두 번 읽지 않게
 * @property disabled  말풍선을 띄우지 않는다. 요소는 그대로 그린다 (켜고 끌 때 요소가 다시 만들어지지 않게 감싼 채로 둔다)
 */
interface TooltipProps {
  content: ReactNode;
  children: ReactElement;
  describe?: boolean;
  disabled?: boolean;
}

/** 마우스를 올린 뒤 뜨기까지(ms). 키보드 포커스는 바로 뜬다 */
const SHOW_DELAY = 300;
/** 마우스가 떠난 뒤 닫히기까지(ms). 그 사이 말풍선 위로 옮기면 남는다 */
const HIDE_DELAY = 120;

/**
 * 아이콘 단추 · 용어에 붙이는 짧은 설명
 *
 * - 마우스는 0.3초 뒤, 키보드 포커스는 바로 뜬다. Esc 로 닫힌다. 말풍선 위로 마우스를 옮겨도 남는다 (WCAG 1.4.13)
 * - 툴팁은 이름이 아니라 설명이다(aria-describedby). 아이콘만 있는 단추에는 aria-label 을 따로 준다
 * - 안에 단추 · 링크를 넣지 않는다 (그럴 땐 Popover). 꼭 알아야 하는 정보는 툴팁에 숨기지 않고 화면에 둔다
 * - 터치 화면에는 hover 가 없다 — 툴팁에만 있는 정보가 없어야 한다
 *
 * @example
 * ```tsx
 * <Tooltip content="저장 뒤에는 바꿀 수 없습니다">
 *   <button type="button" aria-label="코드 안내"><Info className="h-4 w-4" /></button>
 * </Tooltip>
 * ```
 */
const Tooltip = ({ content, children, describe = true, disabled = false }: TooltipProps) => {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();
  const { style } = useFloating(open, anchor, tip, () => setOpen(false));

  const show = (delay: number) => {
    clearTimeout(timer.current);
    if (disabled) return;
    if (!delay) setOpen(true);
    else timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = (delay: number) => {
    clearTimeout(timer.current);
    if (!delay) setOpen(false);
    else timer.current = setTimeout(() => setOpen(false), delay);
  };

  useEffect(() => {
    if (!open) return;
    // document 에서 먼저 받아 Esc 를 썼다고 표시한다 — 툴팁만 닫히고 같은 Esc 로 모달이 닫히지 않게
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      setOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    const t = timer;
    return () => clearTimeout(t.current);
  }, []);

  const child = children as ReactElement<Record<string, unknown>>;
  const own = child.props;
  // button · a · input 처럼 원래 Tab 으로 가는 요소가 아니면 Tab 자리를 준다
  const focusable =
    typeof child.type !== "string" || /^(button|a|input|select|textarea)$/.test(child.type);

  const trigger = cloneElement(child, {
    ref: mergeRefs<HTMLElement>(refOf(child), anchor),
    tabIndex: own.tabIndex ?? (focusable ? undefined : 0),
    "aria-describedby":
      [own["aria-describedby"], open && describe ? id : undefined].filter(Boolean).join(" ") || undefined,
    onMouseEnter: chain(own.onMouseEnter, () => show(SHOW_DELAY)),
    onMouseLeave: chain(own.onMouseLeave, () => hide(HIDE_DELAY)),
    onFocus: chain(own.onFocus, () => show(0)),
    onBlur: chain(own.onBlur, () => hide(0)),
  });

  return (
    <>
      {trigger}
      {open &&
        !disabled &&
        createPortal(
          <div
            ref={tip}
            id={id}
            role="tooltip"
            style={style}
            onMouseEnter={() => clearTimeout(timer.current)}
            onMouseLeave={() => hide(HIDE_DELAY)}
            className="fixed z-60 w-max max-w-[min(20rem,calc(100vw-16px))] overflow-auto whitespace-pre-wrap break-words rounded-md border border-line bg-surface-raised px-3 py-2 text-left text-sm leading-5 text-text-main shadow-lg"
          >
            {content}
          </div>,
          document.body,
        )}
    </>
  );
};

export default Tooltip;
