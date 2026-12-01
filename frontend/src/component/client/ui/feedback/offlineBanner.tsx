import { useEffect, useRef, useState } from "react";
import { WifiOff } from "lucide-react";
import Button from "@/component/client/ui/form/button";
import { useOnlineStatus } from "@/hooks/common/useOnlineStatus";

/**
 * 연결이 끊기면 뜨는 안내 줄 — 포커스를 옮기지 않고 읽어 준다(role=status 자리는 늘 있다). 아이콘은 장식, 글로 상황을 알린다.
 * 연결되면 저절로 사라지고 onRetry(다시 불러오기)를 부른다. '다시 시도'를 눌러도 아직 끊겨 있으면 "아직 연결되지 않았습니다"를 알린다. 화면 머리 아래에 하나만 둔다.
 * <OfflineBanner onRetry={refetch} />
 */
const OfflineBanner = ({ onRetry }: { onRetry?: () => void }) => {
  const online = useOnlineStatus();
  const [note, setNote] = useState("");
  const was = useRef(online);
  const retryRef = useRef(onRetry);
  retryRef.current = onRetry;
  useEffect(() => {
    if (online && !was.current) {
      setNote("");
      retryRef.current?.();
    }
    was.current = online;
  }, [online]);
  return (
    <div role="status">
      {!online && (
        <div className="flex items-start gap-3 rounded border border-warning/60 bg-warning-bg px-4 py-3 text-sm">
          <WifiOff aria-hidden size={18} className="mt-px shrink-0 text-warning" />
          <div className="min-w-0 flex-1">
            <div className="font-bold text-text-main">인터넷 연결이 끊겼습니다</div>
            <div className="mt-0.5 text-text-main">{note || "연결되면 화면을 다시 불러옵니다."}</div>
          </div>
          <Button
            variant="sub2"
            size="sm"
            className="shrink-0 self-center"
            onClick={() => {
              if (navigator.onLine) retryRef.current?.();
              else setNote(note === "아직 연결되지 않았습니다." ? "아직 연결되지 않았습니다. 잠시 뒤 다시 시도하세요." : "아직 연결되지 않았습니다.");
            }}
          >
            다시 시도
          </Button>
        </div>
      )}
    </div>
  );
};

export default OfflineBanner;
