import { type ReactNode } from "react";
import { cx } from "@/component/client/ui/styles";

export type TimelineItem = { id: string; title: ReactNode; time?: string; desc?: ReactNode; status?: "done" | "current" | "upcoming" };

/**
 * 일이 일어난 차례(주문 · 배송 · 처리 기록) — 순서 있는 목록(ol), 지금 단계는 aria-current="step", 아직 안 일어난 단계는 '예정' 배지(글). 점 · 선은 장식, 시간은 글로.
 * 단계 이동을 막 시작하는 흐름의 위치 표시는 Stepper, 바뀐 기록을 자세히 견주면 Table.
 * <Timeline label="배송 진행" items={[{ id: "1", title: "주문 접수", time: "12. 1. 14:02", status: "done" }, { id: "2", title: "배송 중", status: "current" }, { id: "3", title: "배송 완료", status: "upcoming" }]} />
 */
const Timeline = ({ items, label }: { items: TimelineItem[]; label: string }) => {
  return (
    <ol aria-label={label} className="flex flex-col">
      {items.map((it, i) => {
        const st = it.status ?? "done";
        return (
          <li key={it.id} aria-current={st === "current" ? "step" : undefined} className="relative flex gap-3 pb-5 last:pb-0">
            {i < items.length - 1 && <span aria-hidden className={cx("absolute bottom-0 left-[7px] top-5 w-0.5", st === "done" ? "bg-primary" : "bg-line")} />}
            <span aria-hidden className="relative flex w-4 shrink-0 justify-center pt-1">
              <span className={cx("h-3 w-3 rounded-full border-2", st === "done" ? "border-primary bg-primary" : st === "current" ? "border-primary bg-bg-card ring-4 ring-primary/20" : "border-line-strong bg-bg-card")} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className={cx("text-sm", st === "current" ? "font-semibold text-text-main" : st === "upcoming" ? "text-text-sub" : "text-text-main")}>{it.title}</span>
                {st === "upcoming" && <span className="rounded-md border border-line-strong px-1.5 text-xs text-text-sub">예정</span>}
              </div>
              {it.time && <time className="text-xs tabular-nums text-text-sub">{it.time}</time>}
              {it.desc && <div className="text-sm text-text-sub">{it.desc}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Timeline;
