import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx, RING } from "@/component/client/ui/styles";

/**
 * 긴 글을 lines 줄까지만 보이고 '더 보기'로 펼친다. 단추는 실제로 넘칠 때만 글 바로 뒤에 나타나고(aria-expanded · aria-controls), 화면 폭이 바뀌면 다시 잰다.
 * 줄인 글도 화면에 모두 있어 읽기 프로그램은 전체를 읽는다. 여러 덩어리를 접으면 Disclosure · Accordion.
 * <ReadMore lines={3}>{notice.body}</ReadMore>
 */
const ReadMore = ({ children, lines = 3, moreLabel = "더 보기", lessLabel = "접기" }: { children: ReactNode; lines?: number; moreLabel?: string; lessLabel?: string }) => {
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const text = typeof children === "string" ? children : null;
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || open) return;
    const check = () => setOver(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(check);
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [open, lines, text]);
  return (
    <div className="min-w-0">
      <div id={id} ref={box} style={open ? undefined : ({ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: lines, overflow: "hidden" } as CSSProperties)} className="whitespace-pre-line text-sm text-text-main [overflow-wrap:anywhere]">
        {children}
      </div>
      {(over || open) && (
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={cx("mt-1 rounded-md text-sm font-semibold text-primary underline-offset-4 hover:underline", RING)}>
          {open ? lessLabel : moreLabel}
        </button>
      )}
    </div>
  );
};

export default ReadMore;
