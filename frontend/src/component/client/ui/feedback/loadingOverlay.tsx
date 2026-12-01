import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/component/client/ui/styles";
import { useDelayedFlag } from "@/hooks/common/useDelayedFlag";

/**
 * 영역 하나를 덮는 기다림(저장 · 다시 계산하는 동안 그 카드 · 양식을 못 건드리게). 기다리는 동안 안쪽은 inert(누르기 · 포커스 · 읽기 모두 막힘) + aria-busy,
 * 덮개 그림은 0.3초 뒤에 뜬다(빨리 끝나면 안 보임). "{label}" 은 덮개 밖 role=status 로 읽고, 끝나면 doneLabel("저장했습니다")을 읽는다.
 * 화면 전체를 덮지 않는다 — 단추 하나만 막으면 되면 Button loading.
 * <LoadingOverlay loading={saving} label="저장하는 중" doneLabel="저장했습니다"><div>…</div></LoadingOverlay>
 */
const LoadingOverlay = ({ loading, label = "처리하는 중", doneLabel, children, className }: { loading: boolean; label?: string; doneLabel?: string; children: ReactNode; className?: string }) => {
  const shown = useDelayedFlag(loading);
  const [said, setSaid] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const was = useRef(false);
  // 켜지기 직전 포커스 — inert 가 걸리면 안쪽 포커스가 사라진다. 그리는 단계에서 잡아 두었다가(effect 때는 이미 빠졌을 수 있다) 끝나면 돌려준다
  const back = useRef<HTMLElement | null>(null);
  if (loading && !was.current) {
    const a = document.activeElement as HTMLElement | null;
    back.current = a && box.current?.contains(a) ? a : null;
  }
  useEffect(() => {
    if (shown) setSaid(label);
  }, [shown, label]);
  useEffect(() => {
    if (was.current && !loading) {
      setSaid(doneLabel ?? "");
      const b = back.current;
      back.current = null;
      const now = document.activeElement;
      // 사람이 그새 다른 곳으로 옮겼으면 두고, 포커스를 잃었을 때(body)만 돌려준다
      if (b && b !== now && document.contains(b) && (!now || now === document.body)) b.focus({ preventScroll: true });
    }
    was.current = loading;
  }, [loading, doneLabel]);
  // 결과 글은 잠시 뒤 비운다 — 같은 글('저장했습니다')이 다음에도 다시 읽히게
  useEffect(() => {
    if (loading || !said) return;
    const t = setTimeout(() => setSaid(""), 3000);
    return () => clearTimeout(t);
  }, [loading, said]);
  return (
    <div ref={box} aria-busy={loading || undefined} className={cx("relative", className)}>
      <div inert={loading}>{children}</div>
      {shown && (
        // 끝난 뒤 깜빡임 막기로 잠깐 더 보이는 동안(useDelayedFlag)은 누르기를 막지 않는다
        <div
          aria-hidden
          className={cx(
            "absolute inset-0 z-10 flex items-center justify-center gap-2 rounded bg-bg-card/75 text-sm font-semibold text-text-main",
            !loading && "pointer-events-none",
          )}
        >
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent motion-reduce:animate-pulse" />
          {label}
        </div>
      )}
      <span role="status" className="sr-only">
        {said}
      </span>
    </div>
  );
};

export default LoadingOverlay;
