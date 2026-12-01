import { useEffect, useState } from "react";
import { cx } from "@/component/client/ui/styles";
import { useDelayedFlag } from "@/hooks/common/useDelayedFlag";

/**
 * 화면 맨 위 얇은 진행 막대 — 화면을 옮기거나 목록을 다시 불러올 때. 0.3초 넘게 걸릴 때만 나타나 80% 까지 천천히 차고, 끝나면 다 찬 뒤 사라진다(transform 만 움직임, 움직임 줄이기면 전환 없음).
 * 이름 있는 progressbar 이고 안 보일 때는 숨긴다. 불러오는 영역에는 부르는 쪽이 aria-busy 를 건다. 화면 틀 안에 하나만 둔다.
 * <TopLoadingBar loading={isFetching} />
 */
const TopLoadingBar = ({ loading, label = "화면 불러오는 중" }: { loading: boolean; label?: string }) => {
  const shown = useDelayedFlag(loading, 300, 0);
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  useEffect(() => {
    if (!shown) {
      setPhase((p) => (p === "run" ? "done" : p));
      return;
    }
    // 다시 켜지면 처음(0)부터 — 끝남 단계에서 바로 run 으로 가면 막대가 거꾸로 줄어든다. 0 을 한 번 그린 뒤 run 으로
    let alive = true;
    setPhase("idle");
    const r = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (alive) setPhase("run");
      }),
    );
    return () => {
      alive = false;
      cancelAnimationFrame(r);
    };
  }, [shown]);
  useEffect(() => {
    if (phase !== "done") return;
    const t = setTimeout(() => setPhase("idle"), 400);
    return () => clearTimeout(t);
  }, [phase]);
  const scale = phase === "run" ? 0.8 : phase === "done" ? 1 : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-hidden={phase === "idle" || undefined}
      className={cx("pointer-events-none fixed inset-x-0 top-0 h-0.5", "z-60")}
    >
      <div
        className={cx(
          "h-full origin-left bg-primary motion-reduce:transition-none",
          phase === "run" && "transition-transform duration-[8000ms] ease-out",
          phase === "done" && "opacity-0 transition-[transform,opacity] duration-300 [transition-delay:0ms,150ms]",
          phase === "idle" && "opacity-0",
        )}
        style={{ transform: `scaleX(${scale})` }}
      />
    </div>
  );
};

export default TopLoadingBar;
