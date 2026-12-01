import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import { cx, RING, TOUCH } from "@/component/client/ui/styles";

/**
 * 순서를 정하는 짧은 목록(메뉴 순서 · 노출 순서) — 줄을 끌어서 옮기고, 키보드는 손잡이(이름 "{줄} 순서 옮기기")에서 ↑↓, 손가락 · 마우스는 줄마다 위로 · 아래로 단추.
 * 옮긴 뒤 "N개 중 M번째"를 읽어 주고(role=status) 포커스는 옮긴 줄의 같은 단추에 남는다(끝에 닿아 꺼지면 손잡이로). 순서 있는 목록(ol)이라 순서가 함께 읽힌다.
 * 저장은 부르는 쪽 — 옮길 때마다 저장하거나 '순서 저장' 단추를 둔다.
 * <SortableList label="메뉴 순서" items={menus} onChange={setMenus} rowKey={(m) => m.id} rowLabel={(m) => m.name} render={(m) => m.name} />
 */
const SortableList = <T,>({ items, onChange, rowKey, rowLabel, render, label }: {
  items: T[];
  onChange: (items: T[]) => void;
  rowKey: (t: T) => string;
  rowLabel: (t: T) => string;
  render: (t: T) => ReactNode;
  label: string;
}) => {
  const list = useRef<HTMLOListElement>(null);
  const hintId = useId();
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const [said, setSaid] = useState("");
  // 옮긴 뒤 포커스를 둘 줄 — from 은 옮기기 전 items (부르는 쪽이 바꾸지 않으면 다음 그리기에서 지운다)
  const keep = useRef<{ key: string; act: string; from: T[] } | null>(null);
  useEffect(() => {
    const k = keep.current;
    if (!k) return;
    keep.current = null;
    const row = list.current?.querySelector(`[data-key="${CSS.escape(k.key)}"]`);
    (row?.querySelector<HTMLElement>(`[data-act="${k.act}"]:not(:disabled)`) ?? row?.querySelector<HTMLElement>('[data-act="handle"]'))?.focus();
  }, [items]);
  // items 가 바뀌지 않은 채 다시 그려졌으면(부르는 쪽이 순서 바꾸기를 받지 않음) 기억을 지운다 — 나중의 엉뚱한 items 변경에 포커스가 튀지 않게
  useEffect(() => {
    if (keep.current && keep.current.from === items) keep.current = null;
  });
  const move = (from: number, to: number, act: string) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = items.slice();
    const [x] = next.splice(from, 1);
    next.splice(to, 0, x);
    keep.current = { key: rowKey(x), act, from: items };
    onChange(next);
    setSaid(`${rowLabel(x)}: ${items.length}개 중 ${to + 1}번째`);
  };
  const small = cx("relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-sub transition-colors hover:bg-bg-hover hover:text-text-main disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent", RING, TOUCH);
  return (
    <>
      <ol ref={list} aria-label={label} className="flex flex-col divide-y divide-line rounded-lg border border-line bg-bg-card">
        {items.map((it, i) => {
          const k = rowKey(it);
          const name = rowLabel(it);
          return (
            <li
              key={k}
              data-key={k}
              draggable
              onDragStart={(e) => {
                setDrag(k);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", k);
              }}
              onDragOver={(e) => {
                if (drag === null) return;
                e.preventDefault();
                setOver(i);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const from = items.findIndex((x) => rowKey(x) === drag);
                if (from >= 0) move(from, i, "handle");
                setDrag(null);
                setOver(null);
              }}
              onDragEnd={() => {
                setDrag(null);
                setOver(null);
              }}
              className={cx("flex items-center gap-2 px-2 py-1.5 text-sm text-text-main", drag === k && "opacity-50", over === i && drag !== k && "shadow-[inset_0_2px_0_rgb(var(--primary))]")}
            >
              <button
                type="button"
                data-act="handle"
                aria-label={`${name} 순서 옮기기`}
                aria-describedby={hintId}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                    e.preventDefault();
                    move(i, i + (e.key === "ArrowUp" ? -1 : 1), "handle");
                  }
                }}
                className={cx(small, "cursor-grab active:cursor-grabbing")}
              >
                <GripVertical aria-hidden size={16} />
              </button>
              <div className="min-w-0 flex-1">{render(it)}</div>
              <button type="button" data-act="up" aria-label={`${name} 위로`} disabled={i === 0} onClick={() => move(i, i - 1, "up")} className={small}>
                <ArrowUp aria-hidden size={16} />
              </button>
              <button type="button" data-act="down" aria-label={`${name} 아래로`} disabled={i === items.length - 1} onClick={() => move(i, i + 1, "down")} className={small}>
                <ArrowDown aria-hidden size={16} />
              </button>
            </li>
          );
        })}
      </ol>
      <span id={hintId} className="sr-only">
        위 · 아래 화살표로 순서를 바꿉니다
      </span>
      <span role="status" className="sr-only">
        {said}
      </span>
    </>
  );
};

export default SortableList;
