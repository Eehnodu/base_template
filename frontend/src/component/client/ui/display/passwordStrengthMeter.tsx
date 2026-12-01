import { cx } from "@/component/client/ui/styles";
import { passwordStrength } from "@/utils/format/password";

/**
 * 비밀번호 강도 표시 — 강도는 낱말("강도: 보통")로 전하고 바뀌면 읽어 준다(aria-live). 막대 네 칸은 장식. 고칠 점을 글로 함께 보인다.
 * 강도 글 줄은 비어 있어도 높이를 잡아 둔다. PasswordField(autoComplete="new-password") 바로 아래에 둔다.
 * <PasswordStrengthMeter password={pw} />
 */
const PasswordStrengthMeter = ({ password }: { password: string }) => {
  const { score, label, tips } = passwordStrength(password);
  const filled = password ? Math.max(1, score) : 0;
  const color = score <= 1 ? "bg-error" : score === 2 ? "bg-warning" : "bg-success";
  return (
    <div className="flex flex-col gap-1">
      <div aria-hidden className="grid grid-cols-4 gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={cx("h-1 rounded-full", i < filled ? color : "bg-line")} />
        ))}
      </div>
      <span aria-live="polite" className="h-4 text-xs leading-4 text-text-sub">
        {password ? `강도: ${label}` : ""}
      </span>
      {tips.length > 0 && (
        <ul className="flex flex-col gap-0.5 text-xs text-text-sub">
          {tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PasswordStrengthMeter;
