import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import Button from "@/component/client/ui/form/button";
import { cx } from "@/component/client/ui/styles";

type Scroller = HTMLElement | Window;

/** 스크롤되는 요소 찾기 — 가장 가까운 스크롤 조상 → [data-scroll-root] → window */
const findScroller = (from: HTMLElement | null): Scroller => {
  for (let el = from?.parentElement ?? null; el && el !== document.body; el = el.parentElement) {
    const oy = getComputedStyle(el).overflowY;
    if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight) return el;
  }
  return document.querySelector<HTMLElement>("[data-scroll-root]") ?? window;
};
const topOf = (s: Scroller) => (s instanceof Window ? s.scrollY : s.scrollTop);
/** 스크롤 요소의 화면 아래 끝(px) */
const bottomOf = (s: Scroller) => (s instanceof Window ? window.innerHeight : s.getBoundingClientRect().bottom);

/**
 * 맨 위로 단추 — threshold(기본 800px)보다 내렸을 때만 오른쪽 아래에 뜬다. 누르면 맨 위로 가고 포커스를 화면 제목(main 의 h1, 없으면 focusTarget)으로 옮긴다.
 *
 * - 스크롤 요소는 scrollContainer 가 없으면 가장 가까운 스크롤 조상 → `[data-scroll-root]`(admin 레이아웃 본문) → 창 순으로 찾는다. 늦게 그려져 처음에 못 찾으면 스크롤 · 크기 변경 때 다시 찾는다
 * - 스크롤 요소 아래 끝에 StickyActionBar 가 붙어 있으면 그 줄 위로 비켜 선다
 * - 움직임 줄이기 설정이면 부드러운 스크롤 없이 바로 간다. 제목에 잠시 준 tabindex 는 포커스가 떠나면 뗀다
 * - 긴 목록 · 긴 글 화면에만 둔다
 *
 * @example
 * ```tsx
 * <BackToTop />
 * <BackToTop scrollContainer={() => listRef.current} threshold={400} />
 * ```
 */
const BackToTop = ({
  threshold = 800,
  focusTarget,
  scrollContainer,
  label = "맨 위로",
}: {
  threshold?: number;
  focusTarget?: () => HTMLElement | null;
  /** 스크롤되는 요소 — 없으면 저절로 찾는다 */
  scrollContainer?: () => HTMLElement | null;
  label?: string;
}) => {
  const [show, setShow] = useState(false);
  // 아래 고정 줄이 스크롤 요소 아래 끝에 붙어 있으면 그 높이만큼 위로 비켜 선다
  const [lift, setLift] = useState(0);
  const anchor = useRef<HTMLSpanElement>(null);
  const scroller = useRef<Scroller | null>(null);
  const containerRef = useRef(scrollContainer);
  containerRef.current = scrollContainer;

  useEffect(() => {
    let attached: Scroller | null = null;
    const update = () => {
      const s = scroller.current ?? window;
      setShow(topOf(s) > threshold);
      const bar = document.querySelector<HTMLElement>("[data-sticky-bar]");
      const r = bar?.getBoundingClientRect();
      const bottom = bottomOf(s);
      setLift(bar && r && r.bottom >= bottom - 1 ? bar.offsetHeight : 0);
    };
    // 스크롤 요소를 (다시) 찾아 붙인다 — 레이아웃이 늦게 그려지면 처음엔 window 였다가 나중에 본문 div 가 된다
    const attach = () => {
      const next = containerRef.current?.() ?? findScroller(anchor.current);
      if (next === attached) return;
      attached?.removeEventListener("scroll", update);
      next.addEventListener("scroll", update, { passive: true });
      attached = next;
      scroller.current = next;
    };
    const handleResize = () => {
      attach();
      update();
    };
    // 창 스크롤도 듣는다 — 스크롤 요소를 아직 못 찾은 때 창이 움직이면 다시 찾는다
    const handleWindowScroll = () => {
      if (attached === window) attach();
      update();
    };
    attach();
    update();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleWindowScroll, { passive: true, capture: true });
    return () => {
      attached?.removeEventListener("scroll", update);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleWindowScroll, { capture: true });
    };
  }, [threshold]);

  const handleClick = () => {
    const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    (scroller.current ?? window).scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    const t =
      focusTarget?.() ?? document.querySelector<HTMLElement>("main h1") ?? document.querySelector<HTMLElement>("h1");
    if (!t) return;
    if (!t.hasAttribute("tabindex")) {
      t.setAttribute("tabindex", "-1");
      // 포커스가 떠나면 잠시 준 tabindex 를 뗀다 — 제목이 계속 Tab 순서 · 클릭 포커스를 받지 않게
      t.addEventListener("blur", () => t.removeAttribute("tabindex"), { once: true });
    }
    t.focus({ preventScroll: true });
  };

  return (
    <>
      {/* 스크롤 조상을 찾는 자리 — 보이지 않는다 */}
      <span ref={anchor} aria-hidden className="hidden" />
      {show && (
        <Button
          variant="sub2"
          onClick={handleClick}
          leftIcon={<ArrowUp aria-hidden size={16} />}
          style={lift ? { bottom: lift + 16 } : undefined}
          className={cx("fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-6 bg-bg-card shadow-lg", "z-20")}
        >
          {label}
        </Button>
      )}
    </>
  );
};

export default BackToTop;
