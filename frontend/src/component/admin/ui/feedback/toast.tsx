import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, Info, TriangleAlert, X } from "lucide-react";
import ProgressBar from "@/component/admin/ui/feedback/progressBar";

/**
 * Toast 종류
 * - info: 정보
 * - success: 성공
 * - warning: 경고
 * - error: 오류
 */
type ToastType = "info" | "success" | "warning" | "error";

/**
 * Toast 컴포넌트 Props
 *
 * @property open         표시 여부
 * @property onClose      닫기 핸들러 (자동/수동 닫기 시 호출)
 *
 * @property type         토스트 유형 (info/success/warning/error)
 * @property title        제목 텍스트
 * @property description  설명 텍스트
 *
 * @property duration     자동 종료 시간(ms). 0 또는 undefined이면 자동 닫힘 없음
 * @property closable     X 버튼 표시 여부
 *
 * @property className    외부 wrapper 스타일 확장
 */
interface ToastProps {
  open: boolean;
  onClose: () => void;

  type?: ToastType;
  title?: string;
  description?: string;

  duration?: number;
  closable?: boolean;
  className?: string;
  /**
   * 진행 알림 — 몇 초 넘게 걸리는 일(올리기 · 대량 발송)의 'N/M건'. 있으면 막대를 보이고, 끝날 때까지(value < max) 저절로 닫히지 않는다.
   * 끝나면 type · title 을 결과로 바꾸고(예: success "12건 올렸습니다") progress 를 지운다
   */
  progress?: { value: number; max: number };
  /** 진행 중 '취소' — progress 가 있을 때만 보인다 */
  onCancel?: () => void;
}

/**
 * Toast 컴포넌트
 *
 * 화면 상단 중앙에 잠시 나타나는 알림 UI입니다.
 *
 * - info/success/warning/error 타입 지원
 * - duration(ms) 설정 시 자동으로 사라짐
 * - closable=true이면 X 버튼으로 직접 닫기 가능
 * - 색상은 soft-tone (50 계열)으로 제공
 * - 기본 위치: top-center
 *
 * @example 기본 사용
 * ```tsx
 * <Toast
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   title="저장 완료"
 *   description="변경 사항이 저장되었습니다."
 * />
 * ```
 *
 * @example 자동 사라짐 2초
 * ```tsx
 * <Toast
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   duration={2000}
 * />
 * ```
 *
 * @example type 사용
 * ```tsx
 * <Toast
 *   open={open}
 *   onClose={close}
 *   type="error"
 *   title="오류 발생"
 * />
 * ```
 */
const Toast = ({
  open,
  onClose,
  type = "info",
  title,
  description,
  duration = 5000,
  closable = true,
  className = "",
  progress,
  onCancel,
}: ToastProps) => {
  const running = !!progress && progress.value < progress.max;
  // 진행은 25% 마디와 끝에서만 읽힌다 — 막대 · 'N/M건' 글은 숨기고 이 글만 알림 자리에 둔다 (건마다 읽으면 다른 안내를 덮는다)
  const progressSay = (() => {
    if (!progress) return "";
    const ratio = progress.max > 0 ? Math.min(1, Math.max(0, progress.value / progress.max)) : 0;
    return ratio >= 1 ? `${title ?? "진행"} 완료` : `${title ?? "진행"} ${Math.floor(ratio * 4) * 25}%`;
  })();
  // 마우스가 올라가 있거나 포커스가 안에 있는 동안은 저절로 닫히지 않는다 (읽는 중에 사라지지 않게, WCAG 2.2.1)
  const [paused, setPaused] = useState(false);

  // 닫히면 멈춤을 푼다 — 마우스를 올린 채 X 로 닫으면 mouseleave 가 오지 않는다
  useEffect(() => {
    if (!open) setPaused(false);
  }, [open]);

  useEffect(() => {
    if (!open || paused || running) return;
    if (!duration || duration <= 0) return;

    const timer = window.setTimeout(() => {
      onClose();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [open, paused, running, duration, onClose]);

  // Soft color tones
  const colors = {
    info: "bg-info-bg text-info border border-info/30",
    success: "bg-success-bg text-success border border-success/30",
    warning: "bg-warning-bg text-warning border border-warning/30",
    error: "bg-error-bg text-error border border-error/30",
  }[type];

  // Icons
  const icon = {
    info: <Info className="w-4 h-4" />,
    success: <CheckCircle className="w-4 h-4" />,
    warning: <TriangleAlert className="w-4 h-4" />,
    error: <AlertCircle className="w-4 h-4" />,
  }[type];

  const hasDescription = !!description;
  const alignClass = hasDescription ? "items-start" : "items-center";

  // 알림 자리는 늘 그려 두고 내용만 바꾼다 — 새로 붙인 자리는 읽기 프로그램이 읽지 않는다
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`
        pointer-events-none fixed top-12 left-1/2 -translate-x-1/2 z-70
        ${className}
      `}
    >
      {open && (
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
        }}
        className={`
          pointer-events-auto
          min-w-[260px] max-w-[calc(100vw-32px)] sm:max-w-sm
          rounded-md shadow-md
          px-4 py-3
          flex ${alignClass} gap-3
          ${colors}
        `}
      >
        {/* ICON */}
        <span className="flex-shrink-0 mt-[2px]">{icon}</span>

        {/* TEXT */}
        <div className="flex-1">
          {title && <div className="text-sm font-medium">{title}</div>}
          {description && (
            <div className="mt-0.5 text-xs opacity-90 leading-relaxed">
              {description}
            </div>
          )}
          {progress && (
            <div className="mt-2 flex items-center gap-2">
              <span className="sr-only">{progressSay}</span>
              <div aria-hidden className="flex min-w-0 flex-1 items-center gap-2">
              <ProgressBar
                className="min-w-0 flex-1"
                label={title ?? "진행"}
                value={progress.value}
                max={progress.max}
                showValue={false}
              />
              <span className="shrink-0 text-xs tabular-nums">{`${progress.value}/${progress.max}건`}</span>
              </div>
              {running && onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="shrink-0 rounded px-1.5 text-xs underline underline-offset-2 hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
                >
                  취소
                </button>
              )}
            </div>
          )}
        </div>

        {/* CLOSE BUTTON */}
        {closable && (
          <button
            type="button"
            aria-label="알림 닫기"
            onClick={onClose}
            className="ml-1 p-1 rounded hover:bg-bg-hover"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      )}
    </div>
  );
};

export default Toast;
