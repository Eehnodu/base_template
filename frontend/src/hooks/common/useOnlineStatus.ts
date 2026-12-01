import { useSyncExternalStore } from "react";

const onlineSub = (cb: () => void) => {
  addEventListener("online", cb);
  addEventListener("offline", cb);
  return () => {
    removeEventListener("online", cb);
    removeEventListener("offline", cb);
  };
};

/** 인터넷 연결 여부 — online · offline 이벤트를 구독해 바뀌면 바로 다시 그린다(useSyncExternalStore) */
export const useOnlineStatus = () => useSyncExternalStore(onlineSub, () => navigator.onLine, () => true);
