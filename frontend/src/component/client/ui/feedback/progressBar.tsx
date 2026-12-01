/**
 * ProgressBar 컴포넌트 Props
 *
 * @property value      지금까지 한 양
 * @property max        전체 양 (기본 100)
 * @property label      무엇의 진행인지 — 읽기 프로그램이 읽는 이름 (필수)
 * @property showValue  오른쪽 % 글자 표시 (기본 true)
 * @property tone        "main"(기본) | "success"(끝남) | "error"(실패)
 * @property className  외부 래퍼 클래스
 */
interface ProgressBarProps {
  value: number;
  max?: number;
  label: string;
  showValue?: boolean;
  tone?: "main" | "success" | "error";
  className?: string;
}

const TONE = { main: "bg-primary", success: "bg-success", error: "bg-error" } as const;

/**
 * 진행 막대 — 전체 양을 알 때(올리기 · 처리 건수). 3초 넘게 걸리는 작업에 쓴다 (loading.md 1절)
 *
 * - 전체 양을 모르면 Button disabled · Skeleton
 * - % 글자 자리는 폭을 잡아 두어 숫자가 바뀌어도 막대 길이가 그대로다
 * - 다 차면 읽기 프로그램에 '완료'를 알린다 (알림 자리는 처음부터 그려 둔다)
 *
 * @example
 * ```tsx
 * <ProgressBar label="회원 엑셀 올리기" value={done} max={total} />
 * ```
 */
const ProgressBar = ({
  value,
  max = 100,
  label,
  showValue = true,
  tone = "main",
  className = "",
}: ProgressBarProps) => {
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const pct = Math.round(ratio * 100);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(max, Math.max(0, value))}
        aria-valuetext={`${pct}%`}
        className="relative h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-bg-active"
      >
        <div
          className={`absolute inset-0 origin-left rounded-full transition-transform ${TONE[tone]}`}
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>
      {showValue && (
        <span aria-hidden className="w-10 shrink-0 text-right text-xs tabular-nums text-text-sub">
          {pct}%
        </span>
      )}
      <span role="status" className="sr-only">
        {pct === 100 ? `${label} 완료` : ""}
      </span>
    </div>
  );
};

export default ProgressBar;
