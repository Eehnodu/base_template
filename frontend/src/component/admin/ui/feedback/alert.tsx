import type { ReactNode } from "react";
import { AlertCircle, CheckCircle, Info, TriangleAlert, X } from "lucide-react";

/**
 * Alert의 타입
 * - info: 정보
 * - success: 성공
 * - warning: 경고
 * - error: 오류
 */
type AlertType = "info" | "success" | "warning" | "error";

/**
 * Alert의 사이즈 (텍스트/아이콘/패딩 비율 조절)
 */
type AlertSize = "sm" | "md" | "lg";

/**
 * Alert 컴포넌트 Props
 *
 * @property type          알럿 종류(info/success/warning/error)
 * @property variant       "banner"(기본, 풀릴 때까지 남는 상태 알림) | "callout"(글 흐름 안의 참고 · 주의 상자)
 * @property size          알럿 크기(sm/md/lg)
 * @property title         알럿 제목 (굵은 텍스트). callout 에서 없으면 종류 이름(참고 · 완료 · 주의 · 오류)
 * @property description   제목 아래 설명 텍스트
 * @property children      설명 자리에 글 대신 넣을 내용 (링크 등)
 * @property action        오른쪽 동작 단추 (예: '다시 시도')
 * @property closable      닫기(X) 버튼 표시 여부
 * @property onClose       closable=true일 때 X 버튼 클릭 핸들러
 * @property className     외부 래퍼 스타일 추가
 */
interface AlertProps {
  type?: AlertType;
  variant?: "banner" | "callout";
  size?: AlertSize;
  title?: string;
  description?: string;
  children?: ReactNode;
  action?: ReactNode;
  closable?: boolean;
  onClose?: () => void;
  className?: string;
}

const TYPE_NAME: Record<AlertType, string> = {
  info: "참고",
  success: "완료",
  warning: "주의",
  error: "오류",
};

/**
 * Alert 컴포넌트 — 조치할 때까지 남는 안내
 *
 * - 방금 한 동작의 결과는 Toast, 칸 하나의 오류는 InputBox error 로. 이어지는 상태(연동 끊김 · 점검 예정)는 이 배너로
 * - banner: 오류(type="error")는 role=alert, 나머지는 role=status 로 읽힌다. 화면 머리 아래 · 카드 위에 둔다
 * - callout: 글 흐름 안의 참고 상자(role=note, 읽어 주기 없음). 제목이 없으면 종류 이름을 늘 보인다
 * - 색만으로 알리지 않게 아이콘 · 제목이 함께 있다
 * - description 유무에 따라 아이콘 정렬 자동 조절
 *
 * @example 기본 사용
 * ```tsx
 * <Alert type="success" title="저장 완료" />
 * ```
 *
 * @example 설명 + 동작 단추
 * ```tsx
 * <Alert
 *   type="warning"
 *   title="점검 예정"
 *   description="12월 3일 02:00 ~ 04:00 에 접속할 수 없습니다."
 *   action={<Button size="sm" variant="sub2">자세히</Button>}
 * />
 * ```
 *
 * @example 글 안 참고 상자
 * ```tsx
 * <Alert variant="callout" description="저장한 코드는 바꿀 수 없습니다." />
 * ```
 */
const Alert = ({
  type = "info",
  variant = "banner",
  size = "md",
  title,
  description,
  children,
  action,
  closable = false,
  onClose,
  className = "",
}: AlertProps) => {
  const colors = {
    info: "bg-info-bg border-info text-info",
    success: "bg-success-bg border-success text-success",
    warning: "bg-warning-bg border-warning text-warning",
    error: "bg-error-bg border-error text-error",
  }[type];

  const callout = variant === "callout";

  // banner 는 원래 모양 그대로 (기존 호출이 바뀌지 않게). callout 은 본문을 읽기 쉬운 크기 · 색으로
  const sizeStyles = {
    sm: {
      wrapper: "px-3 py-2 text-xs gap-2",
      title: "text-xs font-medium",
      desc: callout ? "text-xs" : "text-[11px]",
      icon: "w-3.5 h-3.5",
      iconTop: callout ? "mt-px" : "mt-[1px]",
    },
    md: {
      wrapper: "px-4 py-3 text-sm gap-3",
      title: "text-sm font-medium",
      desc: callout ? "text-sm" : "text-xs",
      icon: "w-4 h-4",
      iconTop: callout ? "mt-0.5" : "mt-[2px]",
    },
    lg: {
      wrapper: "px-5 py-4 text-base gap-4",
      title: "text-base font-medium",
      desc: "text-sm",
      icon: "w-5 h-5",
      iconTop: callout ? "mt-0.5" : "mt-[3px]",
    },
  }[size];

  const icon = {
    info: <Info aria-hidden className={sizeStyles.icon} />,
    success: <CheckCircle aria-hidden className={sizeStyles.icon} />,
    warning: <TriangleAlert aria-hidden className={sizeStyles.icon} />,
    error: <AlertCircle aria-hidden className={sizeStyles.icon} />,
  }[type];

  const head = title ?? (callout ? TYPE_NAME[type] : undefined);
  const body = children ?? description;
  const hasBody = !!body;

  // 설명이 있으면 위 정렬, 없으면 세로 중앙 정렬
  const containerAlignClass = hasBody ? "items-start" : "items-center";
  const iconWrapperClass = hasBody ? sizeStyles.iconTop : "";

  const content = (
    <>
      {/* ICON */}
      <span className={`flex-shrink-0 ${iconWrapperClass}`}>{icon}</span>

      {/* TEXT */}
      <div className={callout ? "min-w-0 flex-1" : "flex-1"}>
        {head && <div className={sizeStyles.title}>{head}</div>}
        {body && (
          <div
            className={`${sizeStyles.desc} leading-relaxed ${callout ? "text-text-main" : "opacity-90"}`}
          >
            {body}
          </div>
        )}
      </div>

      {action && <div className="shrink-0 self-center">{action}</div>}

      {/* CLOSE BUTTON */}
      {closable && (
        <button
          type="button"
          aria-label="알림 닫기"
          onClick={onClose}
          className={`${
            callout ? "-mr-1 shrink-0" : "absolute top-2 right-2"
          } rounded p-1 hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus`}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </>
  );

  const cls = `border rounded-md flex ${containerAlignClass} ${callout ? "" : "relative"} ${colors} ${sizeStyles.wrapper} ${className}`;

  if (callout) {
    return (
      <aside role="note" className={cls}>
        {content}
      </aside>
    );
  }
  return (
    <div role={type === "error" ? "alert" : "status"} className={cls}>
      {content}
    </div>
  );
};

export default Alert;
