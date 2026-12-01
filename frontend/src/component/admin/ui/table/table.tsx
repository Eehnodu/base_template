import TableHeader from "./tableHeader";
import TableBody from "./tableBody";

/**
 * 테이블 행 높이 및 텍스트 크기 타입
 */
export type Size = "sm" | "md" | "lg";

/**
 * 열 정렬 방식 타입
 */
export type Align = "left" | "center" | "right";

/**
 * Table 열(Column) 정의
 *
 * @property key     행 데이터에서 읽을 key
 * @property header  테이블 헤더에 표시될 텍스트
 * @property width   개별 컬럼 가로 너비 (예: "150px" 또는 "20%")
 * @property align   정렬(left/center/right)
 * @property render  셀 커스텀 렌더 함수(row → ReactNode)
 * @property rowCount 행 개수
 */
// 행 데이터는 화면마다 모양이 달라 필드를 자유롭게 읽을 수 있게 둔다
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TableRow = Record<string, any>;

export interface Column {
  key: string;
  /** 머리 칸. 글 대신 요소(모두 선택 체크 등)를 넣을 수 있다 */
  header: React.ReactNode;
  width?: string;
  align?: Align;
  render?: (row: TableRow) => React.ReactNode;
  icon?: React.ReactNode;
}

/**
 * Table 컴포넌트 Props
 *
 * @property columns    테이블 컬럼 설정 배열
 * @property data       테이블에 표시할 데이터
 * @property size       행 크기(sm/md/lg)
 * @property striped    홀/짝 줄 배경색 적용 여부
 * @property className  외부 wrapper 커스텀 클래스
 * @property onRowClick 행 클릭 시 호출되는 콜백(row 전달)
 * @property rowCount 행 개수
 */
interface TableProps {
  columns: Column[];
  data: TableRow[];
  size?: Size;
  striped?: boolean;
  className?: string;
  onRowClick?: (row: TableRow) => void;
  rowCount?: number;
  icon?: React.ReactNode;
  /** 표 이름 — 읽기 프로그램이 읽는다 (화면에는 안 보인다) */
  caption?: string;
  /** 고른 줄 (useBulkSelection 의 isSelected). 고른 줄은 배경이 바뀐다 (고른 상태는 줄의 체크가 알린다) */
  isSelected?: (row: TableRow) => boolean;
}

/**
 * 테이블 행 사이즈별 클래스
 */
const sizeStyles: Record<Size, string> = {
  sm: "text-xs h-8",
  md: "text-sm h-10",
  lg: "text-base h-12",
};

/**
 * 재사용 가능한 Table 컴포넌트
 *
 * - columns 배열을 기반으로 header/body 자동 구성
 * - render 함수로 셀 단위 커스텀 UI 가능
 * - striped 옵션으로 줄무늬 테이블 표현
 * - row 클릭 핸들링(onRowClick) 지원
 *
 * @example 기본 사용
 * ```tsx
 * const columns = [
 *   { key: "name", header: "이름" },
 *   { key: "age", header: "나이", align: "center" },
 * ];
 *
 * <Table columns={columns} data={rows} />
 * ```
 *
 * @example 커스텀 렌더링
 * ```tsx
 * const columns = [
 *   {
 *     key: "status",
 *     header: "상태",
 *     render: (row) => <StatusTag type={row.status} />,
 *   },
 * ];
 * ```
 */
const Table = ({
  columns,
  data,
  size = "md",
  striped = false,
  className = "",
  onRowClick,
  rowCount,
  caption,
  isSelected,
}: TableProps) => {
  const rowSizeClass = sizeStyles[size];
  const isEmpty = data.length === 0;
  return (
    <div className={`relative w-full overflow-x-auto flex flex-col ${className}`}>
      <table className="table-fixed w-full border-collapse overflow-hidden bg-bg-card text-text-main rounded-b-xl">
        {caption && <caption className="sr-only">{caption}</caption>}
        <TableHeader columns={columns} rowSizeClass={rowSizeClass} />
        <TableBody
          columns={columns}
          data={data}
          rowSizeClass={rowSizeClass}
          striped={striped}
          rowCount={rowCount}
          onRowClick={onRowClick}
          isSelected={isSelected}
        />
      </table>

      {isEmpty && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="text-sm text-text-sub">데이터가 없습니다.</span>
        </div>
      )}
    </div>
  );
};

export default Table;
