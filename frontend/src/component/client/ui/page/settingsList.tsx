import { useId, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Toggle from "@/component/client/ui/form/toggle";
import { cx, RING } from "@/component/client/ui/styles";

export type SettingsItem = { id: string; label: string; desc?: string } & (
  | { kind: "toggle"; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }
  | { kind: "value"; value: string; onClick: () => void }
  | { kind: "custom"; control: ReactNode }
);

/**
 * 설정 화면의 한 묶음 — 제목(h2 · h3)으로 묶어 제목 단위로 옮길 수 있고, 줄은 세 가지:
 * toggle(바로 적용되는 켜기 · 끄기 — Toggle 이 줄 이름 · 설명을 잇는다) · value(지금 값을 보이고 누르면 바꾸는 창 · 화면으로 — 단추 이름에 지금 값) · custom(줄 오른쪽에 아무 부품).
 * <SettingsList title="알림" items={[{ id: "mail", kind: "toggle", label: "메일 알림", desc: "주문이 들어오면 메일로 알립니다", checked: on, onChange: setOn }, { id: "time", kind: "value", label: "알림 시간", value: "오전 9시", onClick: openTime }]} />
 */
const SettingsList = ({ title, items, level = 2 }: { title: string; items: SettingsItem[]; level?: 2 | 3 }) => {
  const base = useId();
  const H = `h${level}` as "h2" | "h3";
  return (
    <section aria-labelledby={`${base}-h`} className="flex flex-col gap-2">
      <H id={`${base}-h`} className="text-sm font-bold text-text-main">
        {title}
      </H>
      <ul className="divide-y divide-line rounded-lg border border-line bg-bg-card">
        {items.map((it) => {
          const lid = `${base}-${it.id}-l`;
          const did = it.desc ? `${base}-${it.id}-d` : undefined;
          const text = (
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span id={lid} className="text-sm font-semibold text-text-main">
                {it.label}
              </span>
              {it.desc && (
                <span id={did} className="text-xs text-text-sub">
                  {it.desc}
                </span>
              )}
            </span>
          );
          return (
            <li key={it.id}>
              {it.kind === "value" ? (
                <button type="button" onClick={it.onClick} aria-label={`${it.label}, 지금 ${it.value}`} aria-describedby={did} className={cx("flex min-h-14 w-full items-center gap-4 px-4 py-3 text-left transition-colors hover:bg-bg-hover", RING)}>
                  {text}
                  <span className="shrink-0 text-sm text-text-sub">{it.value}</span>
                  <ChevronRight aria-hidden size={16} className="shrink-0 text-text-placeholder" />
                </button>
              ) : (
                <div className="flex min-h-14 items-center gap-4 px-4 py-3">
                  {text}
                  {it.kind === "toggle" ? <Toggle checked={it.checked} onChange={it.onChange} disabled={it.disabled} aria-labelledby={lid} aria-describedby={did} /> : <div className="shrink-0">{it.control}</div>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default SettingsList;
