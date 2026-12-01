import type { ReactNode } from "react";

/**
 * DescriptionList 컴포넌트 Props
 *
 * @property items    { label, value } 짝. value 가 비면 '—'
 * @property columns  1(기본) | 2 — 2 면 lg 이상에서 짝을 두 줄로 나란히
 */
interface DescriptionListProps {
  items: { label: string; value: ReactNode }[];
  columns?: 1 | 2;
}

/**
 * 항목명 · 값 짝 — 상세 화면의 읽기 전용 정보
 *
 * - 넓은 화면은 이름 | 값 두 칸, 좁은 화면은 이름 아래 값
 * - 여러 항목을 견줄 때는 Table
 *
 * @example
 * ```tsx
 * <DescriptionList items={[{ label: "가입일", value: formatDate(user.created_at) }, { label: "로그인 방식", value: user.auth_type }]} />
 * ```
 */
const DescriptionList = ({ items, columns = 1 }: DescriptionListProps) => (
  <dl className={`grid gap-x-8 ${columns === 2 ? "lg:grid-cols-2" : ""}`}>
    {items.map((item) => {
      const empty = item.value === null || item.value === undefined || item.value === "";
      return (
        <div
          key={item.label}
          className="flex flex-col gap-0.5 border-b border-line py-2.5 last:border-b-0 sm:flex-row sm:gap-4"
        >
          <dt className="shrink-0 text-sm font-medium text-text-sub sm:w-32">{item.label}</dt>
          <dd className="min-w-0 flex-1 select-text break-words text-sm text-text-main">
            {empty ? <span className="text-text-placeholder">—</span> : item.value}
          </dd>
        </div>
      );
    })}
  </dl>
);

export default DescriptionList;
