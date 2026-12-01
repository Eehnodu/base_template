import { forwardRef, useLayoutEffect, useRef, type InputHTMLAttributes } from "react";
import { cx, CONTROL_H, FIELD, INVALID } from "@/component/client/ui/styles";
import { mergeRefs } from "@/hooks/common/useFloating";
import { onlyDigits, formatMask, type MaskKind } from "@/utils/format/mask";

const MASK_MAX: Record<MaskKind, number> = { phone: 11, bizNo: 10, card: 16 };

const MASK_HINT: Record<MaskKind, { placeholder: string; autoComplete: string }> = {
  phone: { placeholder: "010-1234-5678", autoComplete: "tel" },
  bizNo: { placeholder: "123-45-67890", autoComplete: "off" },
  card: { placeholder: "1234-5678-9012-3456", autoComplete: "cc-number" },
};

/** 형식 글에서 n 번째 숫자 바로 뒤 자리 */
const caretAfter = (s: string, n: number) => {
  if (n <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < s.length; i++) if (/\d/.test(s[i]) && ++seen === n) return i + 1;
  return s.length;
};

/**
 * 형식이 정해진 숫자 칸 — 치는 대로 구분자(-)를 넣어 보이고, 값(value · onChange)은 숫자만 주고받는다(저장 · 검사는 숫자로).
 * 구분자가 들어가도 글자 자리(커서)는 방금 친 숫자 뒤에 남고, 구분자 바로 뒤에서 Backspace 를 누르면 그 앞 숫자가 지워진다(막히지 않음).
 * 붙여넣은 글은 숫자만 남긴다. 숫자 자판(inputMode numeric)과 자동 채우기(전화 tel · 카드 cc-number)가 맞춰져 있다.
 * 칸 이름(aria-label · 이름표)에 무엇을 넣는지 쓰고, 형식 예시는 placeholder(기본값)로 보인다.
 * <MaskedInput aria-label="휴대폰 번호" mask="phone" value={tel} onChange={setTel} />
 */
const MaskedInput = forwardRef<HTMLInputElement, Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> & { mask: MaskKind; value: string; onChange: (digits: string) => void; invalid?: boolean }>(
  ({ mask, value, onChange, invalid, className, placeholder, autoComplete, onKeyDown, ...p }, ref) => {
    const inner = useRef<HTMLInputElement>(null);
    const caret = useRef<number | null>(null);
    const shown = formatMask(mask, value);
    useLayoutEffect(() => {
      const el = inner.current;
      if (caret.current === null || !el || document.activeElement !== el) return;
      const at = caretAfter(shown, caret.current);
      caret.current = null;
      el.setSelectionRange(at, at);
    });
    const emit = (digits: string, caretDigits: number) => {
      const all = onlyDigits(digits);
      const d = all.slice(0, mask === "phone" && all.startsWith("02") ? 10 : MASK_MAX[mask]);
      // 값이 그대로면(글자 · 넘친 숫자를 친 때) 다시 그리지 않으니 자리 기억을 지운다 — 남겨 두면 다음 그리기 때 엉뚱한 자리로 간다
      caret.current = d === value ? null : Math.min(caretDigits, d.length);
      if (d !== value) onChange(d);
    };
    return (
      <input
        ref={mergeRefs<HTMLInputElement>(ref, inner)}
        type="text"
        inputMode="numeric"
        autoComplete={autoComplete ?? MASK_HINT[mask].autoComplete}
        placeholder={placeholder ?? MASK_HINT[mask].placeholder}
        aria-invalid={invalid || p["aria-invalid"] || undefined}
        value={shown}
        onChange={(e) => {
          const el = e.target;
          emit(el.value, onlyDigits(el.value.slice(0, el.selectionStart ?? el.value.length)).length);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || (e.key !== "Backspace" && e.key !== "Delete")) return;
          const el = e.currentTarget;
          const at = el.selectionStart ?? 0;
          if (at !== el.selectionEnd) return;
          // 구분자를 지우려 하면 숫자가 그대로라 막힌 것처럼 보인다 — 구분자 너머의 숫자를 지운다
          if (e.key === "Backspace" && at > 0 && /\D/.test(shown[at - 1])) {
            e.preventDefault();
            const n = onlyDigits(shown.slice(0, at)).length;
            if (n > 0) emit(value.slice(0, n - 1) + value.slice(n), n - 1);
          } else if (e.key === "Delete" && at < shown.length && /\D/.test(shown[at])) {
            e.preventDefault();
            const n = onlyDigits(shown.slice(0, at)).length;
            emit(value.slice(0, n) + value.slice(n + 1), n);
          }
        }}
        className={cx(FIELD, CONTROL_H.md, "tabular-nums", invalid && INVALID, className)}
        {...p}
      />
    );
  },
);
MaskedInput.displayName = "MaskedInput";

export default MaskedInput;
