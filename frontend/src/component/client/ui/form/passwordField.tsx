import { forwardRef, useId, useState, type InputHTMLAttributes } from "react";
import { Check, Eye, EyeOff } from "lucide-react";
import { cx, RING, CONTROL_H, TOUCH, FIELD, INVALID, widthOf, restOf } from "@/component/client/ui/styles";

/**
 * 비밀번호 칸 — 오른쪽 눈 단추로 보기 · 숨기기(aria-pressed, 이름 "비밀번호 보기"는 그대로). 붙여넣기를 막지 않는다(비밀번호 관리자 · 복사한 임시 비밀번호).
 * 새 비밀번호를 만드는 칸은 autoComplete="new-password", 로그인 칸은 기본 "current-password". rules 를 주면 칸 아래 규칙 목록이 칸 설명으로 이어지고
 * 맞은 규칙은 체크 + 숨은 글 '(충족)'로 알린다(색만이 아님). 강도 표시는 PasswordStrengthMeter. 칸 이름은 aria-label 또는 이름표 id 를 aria-labelledby 로 준다.
 * <PasswordField aria-label="새 비밀번호" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} rules={[{ label: "8자 이상", ok: pw.length >= 8 }]} />
 */
const PasswordField = forwardRef<HTMLInputElement, Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { invalid?: boolean; rules?: { label: string; ok: boolean }[] }>(
  ({ className, invalid, rules, autoComplete = "current-password", disabled, "aria-describedby": ariaDescribedBy, ...p }, ref) => {
    const [show, setShow] = useState(false);
    const rulesId = useId();
    return (
      <div className={cx("flex flex-col gap-1.5", widthOf(className))}>
        <div className="relative">
          <input
            ref={ref}
            type={show ? "text" : "password"}
            autoComplete={autoComplete}
            autoCapitalize="none"
            spellCheck={false}
            disabled={disabled}
            aria-invalid={invalid || p["aria-invalid"] || undefined}
            aria-describedby={[ariaDescribedBy, rules?.length ? rulesId : ""].filter(Boolean).join(" ") || undefined}
            className={cx(FIELD, CONTROL_H.md, "pr-10", invalid && INVALID, restOf(className))}
            {...p}
          />
          <button
            type="button"
            aria-label="비밀번호 보기"
            aria-pressed={show}
            disabled={disabled}
            onClick={() => setShow((s) => !s)}
            className={cx("absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-text-sub hover:bg-bg-hover hover:text-text-main disabled:opacity-45", RING, TOUCH)}
          >
            {show ? <EyeOff aria-hidden size={16} /> : <Eye aria-hidden size={16} />}
          </button>
        </div>
        {!!rules?.length && (
          <ul id={rulesId} className="flex flex-col gap-0.5 text-xs">
            {rules.map((r) => (
              <li key={r.label} className={cx("flex items-center gap-1.5", r.ok ? "text-success" : "text-text-sub")}>
                <span aria-hidden className="flex h-3 w-3 items-center justify-center">
                  {r.ok ? <Check size={12} /> : <span className="h-1 w-1 rounded-full bg-current" />}
                </span>
                {r.label}
                <span className="sr-only">{r.ok ? " (충족)" : " (아직 아님)"}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  },
);
PasswordField.displayName = "PasswordField";

export default PasswordField;
