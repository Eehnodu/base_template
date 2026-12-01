import { cx } from "@/component/client/ui/styles";

const SPIN_SIZE = { sm: "h-4 w-4 border-2", md: "h-5 w-5 border-2", lg: "h-8 w-8 border-[3px]" } as const;

/**
 * 돌림표 — 얼마나 걸릴지 모르는 기다림. 도는 표시는 장식이고 label 글을 읽어 준다. 움직임 줄이기 설정에서는 돌지 않는다.
 *
 * - 알림 자리(role=status)는 show 와 상관없이 늘 그려 두고 내용만 바꾼다 — 새로 붙인 자리는 읽기 프로그램이 읽지 않는다
 * - 짧은 요청에 바로 띄우면 깜빡이니 useDelayedFlag 와 함께 쓴다 (loading.md 2절)
 * - 단추 하나의 기다림은 Button loading, 자리가 정해진 첫 화면은 Skeleton, 양을 알면 ProgressBar
 *
 * @example
 * ```tsx
 * <Spinner show={useDelayedFlag(isLoading)} label="공지 불러오는 중" />
 * ```
 */
const Spinner = ({
  show = true,
  label = "불러오는 중",
  size = "md",
  showLabel = false,
  className = "",
}: {
  /** 보일지 — 꺼져 있어도 알림 자리는 남는다 */
  show?: boolean;
  label?: string;
  size?: keyof typeof SPIN_SIZE;
  /** 글을 눈에도 보인다 */
  showLabel?: boolean;
  className?: string;
}) => (
  <span role="status" className={cx("inline-flex items-center gap-2 text-sm text-text-sub", className)}>
    {show && (
      <>
        <span
          aria-hidden
          className={cx(
            "shrink-0 animate-spin rounded-full border-current border-t-transparent motion-reduce:animate-pulse",
            SPIN_SIZE[size],
          )}
        />
        {showLabel ? label : <span className="sr-only">{label}</span>}
      </>
    )}
  </span>
);

export default Spinner;
