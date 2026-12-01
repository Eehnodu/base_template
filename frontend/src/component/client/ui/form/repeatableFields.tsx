import { useEffect, useRef, useState, type ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";
import Button from "@/component/client/ui/form/button";
import { cx, RING, CONTROL_H, TOUCH } from "@/component/client/ui/styles";
import { focusablesIn } from "@/hooks/common/useOverlay";

/**
 * 같은 칸 묶음을 여러 줄 받는 양식(품목 · 연락처 · 옵션). 줄마다 fieldset + 숨은 legend "{itemLabel} N", 지우기 단추 이름 "{itemLabel} N 삭제", 아래 "{itemLabel} 추가".
 * 더하면 새 줄 첫 칸으로, 지우면 그 자리를 이은 줄(마지막이면 앞 줄 · 없으면 추가 단추)로 포커스가 간다. min · max 에 닿으면 지우기 · 추가가 꺼지고, 줄 수는 읽어 준다(role=status).
 * render 의 넷째 인자 rowName("품목 2")을 칸 이름에 붙인다 — 어느 줄의 무슨 값인지 들리게: aria-label={`${rowName} 품명`}
 * 저장 전 양식의 줄이라 지울 때 묻지 않는다(되돌리려면 다시 더한다).
 * <RepeatableFields items={rows} onChange={setRows} rowKey={(r) => r.key} create={() => ({ key: crypto.randomUUID(), name: "", qty: 1 })} itemLabel="품목" max={20}
 *   render={(r, i, update, rowName) => <InputBox aria-label={`${rowName} 품명`} value={r.name} onChange={(v) => update({ ...r, name: v })} />} />
 */
const RepeatableFields = <T,>({ items, onChange, rowKey, create, render, itemLabel = "항목", min = 0, max = 50, summary }: {
  items: T[];
  onChange: (items: T[]) => void;
  rowKey: (t: T) => string;
  create: () => T;
  render: (item: T, index: number, update: (next: T) => void, rowName: string) => ReactNode;
  itemLabel?: string;
  min?: number;
  max?: number;
  /** 바뀔 때 읽어 줄 글 — 기본 "{itemLabel} N개" (합계를 함께 알릴 때 바꾼다) */
  summary?: (items: T[]) => string;
}) => {
  const box = useRef<HTMLDivElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  // 더하기 · 지우기 뒤 포커스를 둘 줄(null 이면 추가 단추) — from 은 바꾸기 전 items (부르는 쪽이 바꾸지 않으면 다음 그리기에서 지운다)
  const focusNext = useRef<string | null | undefined>(undefined);
  const focusFrom = useRef<T[] | null>(null);
  const [said, setSaid] = useState("");
  useEffect(() => {
    const k = focusNext.current;
    if (k === undefined) return;
    focusNext.current = undefined;
    if (k === null) return addRef.current?.focus();
    const row = box.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(k)}"]`);
    const first = focusablesIn(row ?? null)[0];
    first?.focus();
  }, [items]);
  // items 가 바뀌지 않은 채 다시 그려졌으면 기억을 지운다 — 나중의 엉뚱한 items 변경에 포커스가 튀지 않게
  useEffect(() => {
    if (focusNext.current !== undefined && focusFrom.current === items) focusNext.current = undefined;
  });
  const say = (next: T[]) => setSaid(summary ? summary(next) : `${itemLabel} ${next.length}개`);
  const add = () => {
    if (items.length >= max) return;
    const t = create();
    focusNext.current = rowKey(t);
    focusFrom.current = items;
    const next = [...items, t];
    onChange(next);
    say(next);
  };
  const remove = (i: number) => {
    if (items.length <= min) return;
    const next = items.filter((_, j) => j !== i);
    const heir = next[i] ?? next[i - 1];
    focusNext.current = heir ? rowKey(heir) : null;
    focusFrom.current = items;
    onChange(next);
    say(next);
  };
  return (
    <div ref={box} className="flex flex-col gap-2">
      {items.map((it, i) => {
        const rowName = `${itemLabel} ${i + 1}`;
        return (
          <fieldset key={rowKey(it)} data-row={rowKey(it)} className="flex min-w-0 items-start gap-2">
            <legend className="sr-only">{rowName}</legend>
            <div className="flex min-w-0 flex-1 flex-wrap items-start gap-2">{render(it, i, (n) => onChange(items.map((x, j) => (j === i ? n : x))), rowName)}</div>
            <button
              type="button"
              aria-label={`${rowName} 삭제`}
              disabled={items.length <= min}
              onClick={() => remove(i)}
              className={cx("relative flex w-10 shrink-0 items-center justify-center rounded-md text-text-sub transition-colors hover:bg-bg-hover hover:text-error disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-sub", CONTROL_H.md, RING, TOUCH)}
            >
              <Trash2 aria-hidden size={16} />
            </button>
          </fieldset>
        );
      })}
      <div className="flex items-center gap-3">
        <Button ref={addRef} type="button" variant="sub2" leftIcon={<Plus aria-hidden size={16} />} disabled={items.length >= max} onClick={add}>
          {`${itemLabel} 추가`}
        </Button>
        {items.length >= max && <span className="text-xs text-text-sub">{`최대 ${max}개까지 넣을 수 있습니다`}</span>}
      </div>
      <span role="status" className="sr-only">
        {said}
      </span>
    </div>
  );
};

export default RepeatableFields;
