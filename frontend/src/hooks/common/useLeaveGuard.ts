import { useEffect, useRef, useState } from "react";

// 역할: 저장하지 않은 변경이 있을 때 떠나기를 붙잡는 상태. 묻는 창은 admin · client 의 useUnsavedChanges 가 그린다

/**
 * 떠나기 붙잡기
 *
 * - dirty 인 동안 화면 안 링크(<a href> · Link) 누르기를 붙잡아 pending 에 넣는다 (같은 화면 안 이동 · 새 창 · 내려받기는 빼고)
 * - 단추로 떠나는 곳(취소 · 서랍 닫기 · navigate)은 guard 로 감싼다
 * - 창 닫기 · 새로고침 · 주소창 이동은 beforeunload 로 브라우저가 묻는다
 * - 브라우저 뒤로 가기 단추는 막지 못한다 (BrowserRouter 라 useBlocker 를 쓸 수 없다)
 */
export const useLeaveGuard = (dirty: boolean) => {
  const [pending, setPending] = useState<(() => void) | null>(null);
  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;
  const bypass = useRef(false);
  // '나가기'를 누른 뒤의 이동 — 일반 <a> 로 페이지를 떠날 때 beforeunload 가 한 번 더 묻지 않게 잠깐 끈다
  const leaving = useRef(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!dirty) return;
    leaving.current = false;
    const handleUnload = (e: BeforeUnloadEvent) => {
      if (!leaving.current) e.preventDefault();
    };
    // capture 단계에서 받는다 — react-router Link 의 처리보다 먼저
    const handleClick = (e: MouseEvent) => {
      if (bypass.current || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      e.preventDefault();
      e.stopPropagation();
      setPending(() => () => {
        bypass.current = true;
        try {
          a.click();
        } finally {
          bypass.current = false;
        }
      });
    };
    window.addEventListener("beforeunload", handleUnload);
    document.addEventListener("click", handleClick, true);
    return () => {
      clearTimeout(leaveTimer.current);
      window.removeEventListener("beforeunload", handleUnload);
      document.removeEventListener("click", handleClick, true);
    };
  }, [dirty]);

  /** 단추로 떠날 때 감싼다: onClick={() => leave.guard(() => navigate(-1))} */
  const guard = (leave: () => void) => {
    if (dirtyRef.current) setPending(() => leave);
    else leave();
  };

  /** 묻는 창에서 '나가기' */
  const confirm = () => {
    const go = pending;
    setPending(null);
    // 이동하는 동안 beforeunload 를 끈다. 같은 화면에 남으면(이동이 막히면) 1초 뒤 다시 켠다
    leaving.current = true;
    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => {
      leaving.current = false;
    }, 1000);
    go?.();
  };

  /** 묻는 창에서 '취소' · Esc — 머문다 */
  const cancel = () => setPending(null);

  return { guard, asking: !!pending, confirm, cancel };
};
