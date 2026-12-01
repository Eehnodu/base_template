import { type ReactNode } from "react";
import { cx } from "@/component/client/ui/styles";

const DOT: Record<"success" | "warning" | "error" | "info" | "neutral", string> = { success: "bg-success", warning: "bg-warning", error: "bg-error", info: "bg-info", neutral: "bg-text-placeholder" };

/**
 * 상태를 점 + 낱말로(정상 · 지연 · 장애). 점은 장식이고 뜻은 글(children)이 전한다. error 는 바깥 고리를 더해 색이 아닌 모양으로도 다르다.
 * 상태가 바뀌는 판(대시보드)이면 바뀐 항목을 따로 읽어 준다(toast 또는 role=status). 
 * <StatusDot tone="warning">지연</StatusDot>
 */
const StatusDot = ({ tone = "neutral", children }: { tone?: keyof typeof DOT; children: ReactNode }) => {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-text-main">
      <span aria-hidden className={cx("h-2 w-2 shrink-0 rounded-full", DOT[tone], tone === "error" && "ring-2 ring-error/35 ring-offset-1 ring-offset-bg")} />
      {children}
    </span>
  );
};

export default StatusDot;
