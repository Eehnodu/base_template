import { type ReactNode, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { cx } from "@/component/client/ui/styles";

/** 관련 단추 묶음(role=toolbar) — 이름(label)을 주고, ←→ · Home · End 로 단추 사이를 옮긴다(Tab 으로도 닿는다) */
const Toolbar = ({ label, children, className }: { label: string; children: ReactNode; className?: string }) => {
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const bs = [...e.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled])")];
    const i = bs.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    e.preventDefault();
    const n = bs.length;
    bs[e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (i + (e.key === "ArrowRight" ? 1 : n - 1)) % n]?.focus();
  };
  return (
    <div role="toolbar" aria-label={label} onKeyDown={onKey} className={cx("inline-flex flex-wrap items-center gap-1", className)}>
      {children}
    </div>
  );
};

export default Toolbar;
