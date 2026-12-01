import type { Column, TableRow } from "./table";

/** 누르면 줄을 열지 않는 줄 안 요소 */
const ROW_INTERACTIVE =
  'button, a, input, select, textarea, label, [role="button"], [role="checkbox"], [role="option"], [role="listbox"], [role="menuitem"]';

/**
 * TableBody 컴포넌트 Props
 *
 * @property columns       테이블 컬럼 정보 배열
 * @property data          렌더링할 실제 데이터 배열
 * @property rowSizeClass  테이블 행 높이/텍스트 크기 클래스 (Table 컴포넌트에서 계산해 전달)
 * @property striped       줄무늬(지브라) 스타일 적용 여부
 * @property rowCount      행 개수
 * @property onRowClick    각 행 클릭 시 호출되는 콜백
 */
interface TableBodyProps {
  columns: Column[];
  data: TableRow[];
  rowSizeClass: string;
  striped: boolean;
  rowCount?: number;
  onRowClick?: (row: TableRow) => void;
  isSelected?: (row: TableRow) => boolean;
}

/**
 * TableBody 컴포넌트
 *
 * - 컬럼 정의(columns)에 따라 각 셀을 렌더링
 * - render 속성이 있는 경우 커스텀 렌더링 적용
 * - striped 옵션이 true면 홀수 행에 배경색 적용
 * - onRowClick이 전달되면 각 행 클릭 가능
 * - 데이터가 없을 경우 “데이터가 없습니다.” 메시지 출력
 *
 * @example 기본 사용
 * ```tsx
 * <TableBody
 *   columns={columns}
 *   data={rows}
 *   rowSizeClass="text-sm h-10"
 *   striped
 * />
 * ```
 */
const TableBody = ({
  columns,
  data,
  rowSizeClass,
  striped,
  rowCount,
  onRowClick,
  isSelected,
}: TableBodyProps) => {
  const target = rowCount && rowCount > 0 ? rowCount : data.length;
  const emptyCount = Math.max(0, target - data.length);
  return (
    <tbody>
      {data.map((row, index) => {
        const selected = isSelected?.(row) ?? false;
        const stripedClass =
          striped && index % 2 === 1 ? "bg-bg-sub" : "bg-bg-card";
        return (
          <tr
            key={`row-${index}`}
            className={`${rowSizeClass} ${selected ? "bg-bg-active" : stripedClass} ${
              onRowClick
                ? "cursor-pointer hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-line-focus"
                : ""
            }`}
            // 줄을 열 수 있으면 Tab 으로 가서 Enter 로 연다
            tabIndex={onRowClick ? 0 : undefined}
            onClick={(e) => {
              // 줄 안의 단추 · 링크 · 입력을 누르면 줄을 열지 않는다
              if (!onRowClick) return;
              const hit = (e.target as Element).closest(ROW_INTERACTIVE);
              if (hit && e.currentTarget.contains(hit)) return;
              onRowClick(row);
            }}
            onKeyDown={(e) => {
              if (!onRowClick || e.key !== "Enter" || e.target !== e.currentTarget) return;
              e.preventDefault();
              onRowClick(row);
            }}
          >
            {columns.map((col) => {
              const alignClass =
                col.align === "center"
                  ? "text-center"
                  : col.align === "right"
                    ? "text-right"
                    : "text-left";

              return (
                <td
                  key={col.key}
                  className={`px-3 py-2.5 align-middle ${alignClass} ${index < data.length - 1 ? "border-b border-line" : ""}`}
                >
                  {col.render ? col.render(row) : (row[col.key] ?? "")}
                </td>
              );
            })}
          </tr>
        );
      })}

      {emptyCount > 0 &&
        Array.from({ length: emptyCount }).map((_, i) => (
          <tr key={`empty-${i}`} className={rowSizeClass}>
            {columns.map((col) => (
              <td key={col.key} className="px-3 py-2.5 bg-bg-card">
                &nbsp;
              </td>
            ))}
          </tr>
        ))}
    </tbody>
  );
};

export default TableBody;
