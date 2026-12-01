import { useEffect, useRef, useState } from "react";

/**
 * 기다림 표시를 늦게 켜고 너무 빨리 끄지 않는다 — on 이 delay(기본 0.3초) 넘게 이어질 때만 참이 되고, 한 번 켜지면 minShow(기본 0.5초)는 남는다.
 * 빨리 끝나는 요청은 아무것도 띄우지 않아 화면이 깜빡이지 않고 읽기 프로그램도 쓸데없는 안내를 듣지 않는다(rules/frontend/conventions.md 기다림 표시)
 * const busy = useDelayedFlag(isFetching); … {busy && <Spinner />}
 */
export const useDelayedFlag = (on: boolean, delay = 300, minShow = 500) => {
  const [shown, setShown] = useState(false);
  const since = useRef(0);
  useEffect(() => {
    if (on && !shown) {
      const t = setTimeout(() => {
        since.current = Date.now();
        setShown(true);
      }, delay);
      return () => clearTimeout(t);
    }
    if (!on && shown) {
      const left = minShow - (Date.now() - since.current);
      const t = setTimeout(() => setShown(false), Math.max(0, left));
      return () => clearTimeout(t);
    }
  }, [on, shown, delay, minShow]);
  return shown;
};
