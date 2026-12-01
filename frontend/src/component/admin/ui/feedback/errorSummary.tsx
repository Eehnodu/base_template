import { useEffect, useId, useRef, type MouseEvent } from "react";
import { AlertCircle } from "lucide-react";

/** 오류 요약의 한 줄. id 는 그 입력칸에 준 id */
export type FormError = { id: string; label: string; message: string };

/**
 * ErrorSummary 컴포넌트 Props
 *
 * @property errors       고칠 항목 목록. 비면 아무것도 그리지 않는다
 * @property submitCount  제출 횟수. 다시 제출해도 오류가 같을 때 다시 포커스하려고 넘긴다
 * @property title        제목 (기본 "N개 항목을 확인하세요")
 */
interface ErrorSummaryProps {
  errors: FormError[];
  submitCount?: number;
  title?: string;
}

/**
 * 긴 입력 양식의 제출 실패 — 양식 위에 고칠 항목을 모은다
 *
 * - 나타나면 이 상자로 포커스가 오고(role=alert) 제목에 개수를 적는다
 * - 줄을 누르면 그 칸으로 스크롤 · 포커스한다. 칸 아래 오류(errorMessage)와 같은 문구를 쓴다
 * - 제출할 때만 고친다. 입력하는 동안 바꾸면 포커스가 튄다
 * - 오류가 화면 안에 다 보이는 짧은 폼은 쓰지 않고 첫 오류 칸으로 포커스만 옮긴다
 *
 * @example
 * ```tsx
 * <ErrorSummary errors={errors} submitCount={tries} />
 * <InputBox id="notice-title" value={title} onChange={setTitle} error={!!msg.title} errorMessage={msg.title} />
 * ```
 */
const ErrorSummary = ({ errors, submitCount, title }: ErrorSummaryProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const headId = useId();
  const has = errors.length > 0;

  useEffect(() => {
    if (has) ref.current?.focus();
  }, [has, submitCount]);

  if (!has) return null;

  const handleGo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(id);
    el?.scrollIntoView?.({ block: "center" });
    el?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      aria-labelledby={headId}
      className="rounded-md border border-error bg-error-bg px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
    >
      <h2 id={headId} className="flex items-center gap-2 font-medium text-text-main">
        <AlertCircle aria-hidden className="h-4 w-4 shrink-0 text-error" />
        {title ?? `${errors.length}개 항목을 확인하세요`}
      </h2>
      <ul className="mt-2 flex flex-col gap-1 pl-6">
        {errors.map((err) => (
          <li key={err.id}>
            <a
              href={`#${err.id}`}
              onClick={handleGo(err.id)}
              className="rounded text-error underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
            >
              {err.label}: {err.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ErrorSummary;
