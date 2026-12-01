import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, Info, TriangleAlert, X } from "lucide-react";

type ToastType = "info" | "success" | "warning" | "error";

interface ToastProps {
  open: boolean;
  onClose: () => void;
  type?: ToastType;
  title?: string;
  description?: string;
  duration?: number;
  closable?: boolean;
  className?: string;
}

const Toast = ({
  open,
  onClose,
  type = "info",
  title,
  description,
  duration = 5000,
  closable = true,
  className = "",
}: ToastProps) => {
  // 마우스가 올라가 있거나 포커스가 안에 있는 동안은 저절로 닫히지 않는다 (읽는 중에 사라지지 않게, WCAG 2.2.1)
  const [paused, setPaused] = useState(false);

  // 닫히면 멈춤을 푼다 — 마우스를 올린 채 X 로 닫으면 mouseleave 가 오지 않는다
  useEffect(() => {
    if (!open) setPaused(false);
  }, [open]);

  useEffect(() => {
    if (!open || paused) return;
    if (!duration || duration <= 0) return;
    const timer = window.setTimeout(() => onClose(), duration);
    return () => window.clearTimeout(timer);
  }, [open, paused, duration, onClose]);

  const colors = {
    info: "bg-info-bg text-info border border-info/30",
    success: "bg-success-bg text-success border border-success/30",
    warning: "bg-warning-bg text-warning border border-warning/30",
    error: "bg-error-bg text-error border border-error/30",
  }[type];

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
        <span className="flex-shrink-0 mt-[2px]">{icon}</span>

        <div className="flex-1">
          {title && <div className="text-sm font-medium">{title}</div>}
          {description && (
            <div className="mt-0.5 text-xs opacity-90 leading-relaxed">
              {description}
            </div>
          )}
        </div>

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
