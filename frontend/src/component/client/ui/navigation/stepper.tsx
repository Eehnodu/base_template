import { Check } from "lucide-react";

/**
 * Stepper 컴포넌트 Props
 *
 * @property steps    단계 이름 (3 ~ 5개)
 * @property current  지금 단계 (0부터)
 * @property label    목록 이름 (기본 "진행 단계")
 */
interface StepperProps {
  steps: string[];
  current: number;
  label?: string;
}

/**
 * 단계 표시 — 순서가 정해진 3 ~ 5단계 흐름에서 지금 단계와 끝낸 단계
 *
 * - 끝낸 단계는 체크 + 읽기 프로그램용 '(완료)', 지금 단계는 aria-current="step". 번호 · 연결선은 장식
 * - 다음 단계로 넘어가면 포커스를 새 단계의 제목이나 첫 칸으로 옮기고, 이전 단계로 돌아가도 입력값은 남긴다 (부르는 쪽 몫)
 * - 좁은 폭에서는 줄바꿈된다
 *
 * @example
 * ```tsx
 * <Stepper steps={["파일 선택", "검토", "등록"]} current={1} />
 * ```
 */
const Stepper = ({ steps, current, label = "진행 단계" }: StepperProps) => (
  <ol aria-label={label} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
    {steps.map((step, i) => {
      const done = i < current;
      const now = i === current;
      return (
        <li key={step} aria-current={now ? "step" : undefined} className="flex items-center gap-2">
          {i > 0 && (
            <span
              aria-hidden
              className={`h-px w-4 sm:w-6 ${done || now ? "bg-primary" : "bg-line-strong"}`}
            />
          )}
          <span
            aria-hidden
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium tabular-nums ${
              done
                ? "border-primary bg-primary text-text-inverse"
                : now
                  ? "border-primary text-text-main"
                  : "border-line-strong text-text-sub"
            }`}
          >
            {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
          </span>
          <span className={`whitespace-nowrap ${now ? "font-medium text-text-main" : "text-text-sub"}`}>
            {step}
            {done && <span className="sr-only"> (완료)</span>}
          </span>
        </li>
      );
    })}
  </ol>
);

export default Stepper;
