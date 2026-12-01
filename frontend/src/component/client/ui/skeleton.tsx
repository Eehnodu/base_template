// 역할: 스켈레톤 블록. 모양은 className · variant 로, 색과 반짝임은 index.css 의 .skeleton 이 맡는다
import type { Column, Size } from "@/component/client/ui/table/table";

interface SkeletonProps {
  /**
   * block: 크기를 className 으로 정한 블록 하나 (기본)
   * line : 글 줄 lines 개 — 한 줄 20px(text-sm 줄 높이), 마지막 줄은 짧게
   * table: Table 과 같은 머리 · 줄 높이 · 열 폭. 같은 columns · size 를 그대로 넘긴다
   */
  variant?: "block" | "line" | "table";
  className?: string;
  /** line 의 줄 수 (기본 3) */
  lines?: number;
  /** table 의 열 — Table 에 넘길 columns 그대로 */
  columns?: Column[];
  /** table 의 줄 수 (기본 5) */
  rows?: number;
  /** table 의 줄 높이 — Table 의 size 와 같게 (기본 md) */
  size?: Size;
  /** 읽기 프로그램에 한 번 알릴 문구. table 은 기본 "불러오는 중" */
  label?: string;
}

const ROW_H: Record<Size, string> = { sm: "h-8", md: "h-10", lg: "h-12" };

/**
 * 데이터를 기다리는 동안 실제 콘텐츠와 같은 자리를 잡아 두는 블록.
 *
 * 스피너와 달리 화면 구조가 먼저 보이므로 무엇을 기다리는지 알 수 있고,
 * 데이터가 오면 같은 자리에 내용이 채워져 레이아웃이 튀지 않는다.
 * 회색 블록은 보조기기에 의미가 없으므로 aria-hidden 으로 감추고, label 이 있으면 role=status 로 한 번 읽어 준다.
 *
 * @example
 * ```tsx
 * <Skeleton className="h-10 w-40" />
 * <Skeleton variant="line" lines={4} />
 * <Skeleton variant="table" columns={columns} rows={10} />
 * ```
 */
const Skeleton = ({
  variant = "block",
  className = "",
  lines = 3,
  columns = [],
  rows = 5,
  size = "md",
  label,
}: SkeletonProps) => {
  const say = label ?? (variant === "table" ? "불러오는 중" : undefined);
  const status = say && (
    <span role="status" className="sr-only">
      {say}
    </span>
  );

  if (variant === "block") {
    const block = <span aria-hidden className={`skeleton block rounded-lg ${className}`} />;
    if (!status) return block;
    return (
      <>
        {block}
        {status}
      </>
    );
  }

  if (variant === "line") {
    return (
      <div aria-busy={say ? true : undefined} className={`flex flex-col ${className}`}>
        <div aria-hidden className="flex flex-col">
          {Array.from({ length: lines }, (_, i) => (
            <span key={i} className="flex h-5 items-center">
              <span
                className={`skeleton block h-3 rounded ${i === lines - 1 && lines > 1 ? "w-3/5" : "w-full"}`}
              />
            </span>
          ))}
        </div>
        {status}
      </div>
    );
  }

  const rowH = ROW_H[size];
  return (
    <div aria-busy className={`w-full overflow-x-auto ${className}`}>
      <table aria-hidden className="w-full table-fixed border-collapse bg-bg-card">
        <thead className="border-b border-t border-line bg-bg-sub">
          <tr className={rowH}>
            {columns.map((col) => (
              <th
                key={col.key}
                style={col.width ? { width: col.width } : undefined}
                className="px-3 py-2 text-left text-sm font-medium text-text-main"
              >
                {typeof col.header === "string" ? col.header : null}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, r) => (
            <tr key={r} className={`${rowH} ${r < rows - 1 ? "border-b border-line" : ""}`}>
              {columns.map((col) => (
                <td key={col.key} className="px-3 py-2.5 align-middle">
                  <span
                    className={`flex ${
                      col.align === "center" ? "justify-center" : col.align === "right" ? "justify-end" : ""
                    }`}
                  >
                    <span
                      className={`skeleton block h-3 rounded ${
                        col.align === "center" || col.align === "right" ? "w-2/3" : "w-full max-w-[12rem]"
                      }`}
                    />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {status}
    </div>
  );
};

export default Skeleton;
