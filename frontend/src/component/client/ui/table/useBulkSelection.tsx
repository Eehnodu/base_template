import Checkbox from "@/component/client/ui/form/checkbox";
import type { Column, TableRow } from "@/component/client/ui/table/table";
import { useBulkSelection as useSelectionState } from "@/hooks/common/useBulkSelection";

/**
 * 표 여러 줄 고르기 — 상태(hooks/common/useBulkSelection) + Table 앞에 붙일 체크 열
 *
 * - 머리 칸은 '모두 선택'(일부만 고르면 indeterminate). 줄 체크 이름은 "{rowLabel} 선택"
 * - rows 가 바뀌면 지금 rows 에 없는 줄은 고른 것에서 빠진다 (지운 줄 · 거르기 · 쪽 이동으로 빠진 줄이 일괄 대상에 남지 않는다)
 * - 체크를 눌러도 줄이 열리지 않는다 (onRowClick 과 겹치지 않는다)
 *
 * @example
 * ```tsx
 * const selection = useBulkSelection(rows, (r) => String(r.id), (r) => r.title);
 * <BulkBar count={selection.count} onClear={selection.clear}>
 *   <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>삭제</Button>
 * </BulkBar>
 * <Table columns={[selection.column, ...columns]} data={rows} isSelected={selection.isSelected} />
 * ```
 */
export const useBulkSelection = (
  rows: TableRow[],
  rowKey: (row: TableRow) => string,
  rowLabel: (row: TableRow) => string = rowKey,
) => {
  const state = useSelectionState(rows, rowKey);

  const column: Column = {
    key: "__select",
    width: "48px",
    align: "center",
    header: (
      <span className="inline-flex">
        <Checkbox
          aria-label="모두 선택"
          checked={state.all}
          indeterminate={state.some}
          onChange={state.toggleAll}
        />
      </span>
    ),
    render: (row) => (
      <span className="inline-flex">
        <Checkbox
          aria-label={`${rowLabel(row)} 선택`}
          checked={state.isSelected(row)}
          onChange={() => state.toggle(row)}
        />
      </span>
    ),
  };

  return { ...state, column };
};
