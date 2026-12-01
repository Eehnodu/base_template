import { useEffect, useId, useRef, useState } from "react";
import { Pencil } from "lucide-react";
import Button from "@/component/client/ui/form/button";
import { cx, RING, CONTROL_H, FIELD, INVALID, UNDER } from "@/component/client/ui/styles";

/**
 * 상세 화면의 값 하나를 그 자리에서 고친다 — 읽기 상태는 단추(이름 "{label}: {값}, 수정"), 누르면 칸으로 바뀌고 포커스가 칸에 간다.
 * Enter · '저장' 은 저장, Esc · '취소' 는 원래 값으로. 끝나면 포커스가 값 단추로 돌아온다. 읽기 · 고치기 높이가 같아 줄이 밀리지 않는다.
 * onSave 가 Promise 면 끝날 때까지 처리 중, 실패하면 칸을 남기고 칸 아래에 오류를 둔다(사람이 다시 저장하거나 취소할 때까지 남는다). validate 는 오류 글을 돌려준다.
 * 여러 칸을 함께 고치면 Drawer · Modal 양식을 쓴다.
 * <InlineEdit label="거래처 이름" value={c.name} onSave={(v) => api.patch({ name: v })} validate={(v) => (v ? "" : "이름을 입력하세요")} />
 */
const InlineEdit = ({ value, onSave, label, placeholder = "비어 있음", validate, disabled, size = "md", maxLength }: {
  value: string;
  onSave: (v: string) => void | Promise<unknown>;
  label: string;
  placeholder?: string;
  validate?: (v: string) => string | undefined;
  disabled?: boolean;
  size?: "sm" | "md";
  maxLength?: number;
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const back = useRef(false);
  const retry = useRef(false);
  const errId = useId();
  useEffect(() => {
    if (!editing && back.current) {
      back.current = false;
      trigger.current?.focus();
    }
  }, [editing]);
  // 저장 중에는 칸이 꺼져(disabled) 포커스를 잃는다 — 실패하면 칸으로 돌려준다(바로 고쳐 다시 저장하게)
  useEffect(() => {
    if (busy || !retry.current) return;
    retry.current = false;
    field.current?.focus();
  }, [busy]);
  const close = () => {
    back.current = true;
    setErr("");
    setEditing(false);
  };
  const save = async () => {
    const v = draft.trim();
    if (v === value) return close();
    const m = validate?.(v);
    if (m) return setErr(m);
    const r = onSave(v);
    if (r instanceof Promise) {
      setBusy(true);
      try {
        await r;
      } catch {
        retry.current = true;
        setBusy(false);
        return setErr("저장하지 못했습니다. 다시 시도하세요");
      }
      setBusy(false);
    }
    close();
  };
  if (!editing)
    return (
      <button
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-label={`${label}: ${value || placeholder}, 수정`}
        onClick={() => {
          setDraft(value);
          setErr("");
          setEditing(true);
        }}
        className={cx("group inline-flex w-full min-w-0 items-center justify-between gap-2 rounded-md border border-transparent px-2 text-left text-sm text-text-main transition-colors hover:border-line-strong hover:bg-bg-hover disabled:cursor-not-allowed disabled:hover:border-transparent disabled:hover:bg-transparent", CONTROL_H[size], RING)}
      >
        <span className={cx("min-w-0 truncate", !value && "text-text-placeholder")}>{value || placeholder}</span>
        <Pencil aria-hidden size={14} className="shrink-0 text-text-sub opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
      </button>
    );
  return (
    <div className="relative flex min-w-0 items-center gap-1.5">
      <input
        ref={field}
        autoFocus
        aria-label={label}
        aria-invalid={!!err || undefined}
        aria-describedby={err ? errId : undefined}
        maxLength={maxLength}
        value={draft}
        disabled={busy}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || e.keyCode === 229) return;
          if (e.key === "Enter") {
            e.preventDefault();
            save();
          } else if (e.key === "Escape") {
            e.preventDefault(); // 감싼 Modal 이 같이 닫히지 않게
            close();
          }
        }}
        className={cx(FIELD, CONTROL_H[size], "min-w-0 flex-1 px-2", err && INVALID)}
      />
      <Button size={size} loading={busy} onClick={save}>
        저장
      </Button>
      <Button size={size} variant="sub2" disabled={busy} onClick={close}>
        취소
      </Button>
      <span id={errId} aria-live="polite" className={cx(UNDER, "text-error")}>
        {err}
      </span>
    </div>
  );
};

export default InlineEdit;
