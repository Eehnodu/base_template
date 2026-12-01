import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * TabPanel 컴포넌트 Props
 *
 * @property id        Tabs 에 준 것과 같은 id
 * @property value     이 내용의 탭 값
 * @property current   지금 고른 탭
 * @property children  내용 (고른 탭의 것만 그린다)
 */
interface TabPanelProps {
  id: string;
  value: string;
  current: string;
  children: ReactNode;
}

/**
 * 탭 내용 — 고른 탭의 것만 보인다
 *
 * - 안에 포커스할 요소(단추 · 링크 · 칸)가 없을 때만 내용 칸이 Tab 자리(tabIndex 0)를 갖는다 — 글뿐인 내용도 키보드로 닿게 (WAI-ARIA tabs)
 */
const TabPanel = ({ id, value, current, children }: TabPanelProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setInner(!!el.querySelector(FOCUSABLE));
    check();
    if (typeof MutationObserver === "undefined") return;
    const mo = new MutationObserver(check);
    mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "tabindex", "href"] });
    return () => mo.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="tabpanel"
      id={`${id}-panel-${value}`}
      aria-labelledby={`${id}-tab-${value}`}
      hidden={value !== current}
      tabIndex={inner ? undefined : 0}
      className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
    >
      {value === current ? children : null}
    </div>
  );
};

export default TabPanel;
