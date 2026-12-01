import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Breadcrumb 컴포넌트 Props
 *
 * @property items  경로. 앞에서부터 상위 → 지금 화면. 마지막 항목은 링크가 아닌 글
 * @property label  내비 이름 (기본 "현재 위치")
 */
interface BreadcrumbProps {
  items: { label: string; to?: string }[];
  label?: string;
}

/**
 * 경로 표시 — 3단계 이상 깊은 화면의 위치와 상위로 가는 길
 *
 * - 2단계 이하(목록 → 상세)는 쓰지 않는다. admin 헤더가 이미 메뉴 제목을 보여 준다
 * - 마지막(지금 화면)은 링크가 아닌 글(aria-current="page")
 *
 * @example
 * ```tsx
 * <Breadcrumb items={[{ label: "회원 관리", to: "/admin/user" }, { label: "홍길동", to: `/admin/user/${id}` }, { label: "결제 내역" }]} />
 * ```
 */
const Breadcrumb = ({ items, label = "현재 위치" }: BreadcrumbProps) => (
  <nav aria-label={label}>
    <ol className="flex flex-wrap items-center gap-1 text-sm text-text-sub">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <li key={`${item.label}-${i}`} className="flex min-w-0 items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 shrink-0 text-text-placeholder" />}
            {last || !item.to ? (
              <span
                aria-current={last ? "page" : undefined}
                className={`truncate ${last ? "font-medium text-text-main" : ""}`}
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="truncate rounded underline-offset-4 hover:text-text-main hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
              >
                {item.label}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumb;
