import Button from "@/component/client/ui/form/button";
import { cx } from "@/component/client/ui/styles";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

/** 저장한 시각 글 — 잘못된 날짜면 "" (Intl 이 RangeError 를 던지지 않게) */
const timeWord = (d: Date | string | number) => {
  const t = new Date(d);
  return Number.isNaN(t.getTime()) ? "" : new Intl.DateTimeFormat("ko", { hour: "numeric", minute: "2-digit" }).format(t);
};

/**
 * 자동 저장 화면의 상태 글 — '저장 중' · '저장됨 오후 2:30' · '저장 실패'. 점 색과 함께 글로 적고 바뀌면 조용히 읽어 준다(role=status). 저장 중 깜빡임은 움직임 줄이기에서 멈춘다.
 * 실패는 글('저장 실패')로 남고, onRetry 를 주면 '다시 시도' 단추가 붙는다. 꼭 알려야 하면 화면이 Toast(type="error")를 함께 띄운다. 자동 저장 화면은 떠날 때 묻지 않는다(conventions.md "자리별 UI 기준").
 * <AutosaveIndicator status={save.status} savedAt={save.at} onRetry={save.retry} />
 */
const AutosaveIndicator = ({ status, savedAt, onRetry }: { status: SaveStatus; savedAt?: Date | string | number; onRetry?: () => void }) => {
  const text = status === "saving" ? "저장 중" : status === "saved" ? `저장됨 ${savedAt !== undefined ? timeWord(savedAt) : ""}`.trim() : status === "error" ? "저장 실패" : "";
  return (
    <span className="inline-flex min-h-10 items-center gap-2 text-xs text-text-sub">
      <span role="status" className="inline-flex items-center gap-1.5 tabular-nums">
        {status !== "idle" && <span aria-hidden className={cx("h-2 w-2 shrink-0 rounded-full", status === "saving" ? "animate-pulse bg-text-placeholder motion-reduce:animate-none" : status === "saved" ? "bg-success" : "bg-error")} />}
        <span className={cx(status === "error" && "font-semibold text-error")}>{text}</span>
      </span>
      {status === "error" && onRetry && (
        <Button variant="sub2" size="sm" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </span>
  );
};

export default AutosaveIndicator;
