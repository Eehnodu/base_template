import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { cx, CONTROL_H, FIELD, INVALID } from "@/component/client/ui/styles";

/**
 * 문자 · 메일 인증번호(숫자 length 자리)를 한 칸에 한 자리씩. 칸 묶음은 role=group(이름 label), 칸마다 "인증번호 1/6자리".
 * 첫 칸이 autoComplete="one-time-code" 라 휴대폰 문자 자동 채우기 · 붙여넣기가 모든 칸에 나눠 들어간다. 숫자 말고는 받지 않는다.
 * 글자를 치면 다음 칸으로, 빈 칸에서 Backspace 는 앞 칸으로, ←→ 는 칸 사이를 옮긴다. 다 채우면 onComplete 와 함께 읽어 준다(role=status).
 * 값은 앞에서부터 이어진 숫자 글(빈 칸을 건너뛰지 않는다 — 뒤 칸을 누르면 첫 빈 칸으로 간다).
 * <OtpInput value={code} onChange={setCode} onComplete={verify} invalid={!!err} />
 */
const OtpInput = ({ value, onChange, length = 6, label = "인증번호", disabled, invalid, onComplete, autoFocus, "aria-describedby": ariaDescribedBy }: {
  value: string;
  onChange: (v: string) => void;
  length?: number;
  label?: string;
  disabled?: boolean;
  invalid?: boolean;
  onComplete?: (v: string) => void;
  autoFocus?: boolean;
  "aria-describedby"?: string;
}) => {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [msg, setMsg] = useState("");
  const code = value.replace(/\D/g, "").slice(0, length);
  // 지금 값 — 칸을 옮기는 순간(다시 그리기 전)에도 '첫 빈 칸'을 바로 알도록 emit 이 먼저 고친다
  const latest = useRef(code);
  latest.current = code;
  const focusAt = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();
  const emit = (next: string, at: number) => {
    const prev = latest.current;
    latest.current = next;
    onChange(next);
    focusAt(at);
    // 다 찼고 이전 값과 다르면 — 빈 칸을 채운 때뿐 아니라 가득 찬 값에서 한 칸을 고친 때도 다시 확인한다
    if (next.length === length && next !== prev) {
      setMsg(`${label} ${length}자리를 모두 입력했습니다`);
      onComplete?.(next);
    } else setMsg("");
  };
  /** i 자리부터 digits 를 덮어쓴다 */
  const write = (i: number, raw: string) => {
    const add = raw.replace(/\D/g, "");
    if (!add) return;
    // 붙여넣기 · 자동 채우기로 length 자리 이상이 오면 어느 칸에서든 첫 칸부터 채운다
    const from = add.length >= length ? 0 : Math.min(i, code.length);
    const cur = latest.current;
    const next = (cur.slice(0, from) + add + cur.slice(from + add.length)).slice(0, length);
    emit(next, from + add.length);
  };
  const onKey = (i: number) => (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (code[i]) emit(code.slice(0, i) + code.slice(i + 1), i);
      else if (i > 0) emit(code.slice(0, i - 1) + code.slice(i), i - 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusAt(i - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (i < code.length) focusAt(i + 1);
    }
  };
  return (
    <div role="group" aria-label={label} aria-describedby={ariaDescribedBy} className="flex items-center gap-2">
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          autoFocus={autoFocus && i === 0}
          aria-label={`${label} ${i + 1}/${length}자리`}
          aria-invalid={invalid || undefined}
          disabled={disabled}
          value={code[i] ?? ""}
          onFocus={(e) => (i > latest.current.length ? focusAt(latest.current.length) : e.currentTarget.select())}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            // 이미 숫자가 있는 칸에 한 글자를 더 친 때(길이 2)만 새 글자를 고른다. length 자리 이상(자동 채우기 · 붙여넣기)은 0번 칸부터 통째로
            write(i, v.length === 2 && code[i] ? v.replace(code[i], "") || v[0] : v);
          }}
          onPaste={(e) => {
            e.preventDefault();
            write(i, e.clipboardData.getData("text"));
          }}
          onKeyDown={onKey(i)}
          className={cx(FIELD, CONTROL_H.md, "w-10 px-0 text-center font-semibold tabular-nums sm:text-base", invalid && INVALID)}
        />
      ))}
      <span role="status" className="sr-only">
        {msg}
      </span>
    </div>
  );
};

export default OtpInput;
