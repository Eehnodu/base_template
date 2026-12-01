import type { ReactNode } from "react";
import Button from "@/component/client/ui/form/button";

/**
 * BulkBar 컴포넌트 Props
 *
 * @property count     고른 개수 (useBulkSelection 의 count)
 * @property onClear   선택 해제
 * @property children  일괄 작업 단추 (고른 것이 있을 때만 보인다)
 * @property label     도구 줄 이름 (기본 "선택한 항목 작업")
 */
interface BulkBarProps {
  count: number;
  onClear: () => void;
  children?: ReactNode;
  label?: string;
}

/**
 * 고른 개수 줄 (일괄 작업 막대) — 표 위, 목록 머리 줄에 둔다
 *
 * - 고른 것이 없어도 줄 높이는 잡아 두어 고르는 순간 표가 밀리지 않는다
 * - 'N건 선택'을 늘 보이고, 고른 것이 있을 때만 작업 단추 · '선택 해제'가 보인다 (쓸 수 없는 단추를 두지 않는다)
 * - 개수는 읽기 프로그램이 읽는다 (알림 자리는 처음부터 그려 둔다)
 * - 되돌리기 어려운 일괄 작업(삭제)은 확인 Modal("선택한 3건을 삭제할까요?"), 결과는 '2건 완료 · 1건 실패(사유)'처럼 나눠 알린다
 */
const BulkBar = ({ count, onClear, children, label = "선택한 항목 작업" }: BulkBarProps) => (
  <div role="toolbar" aria-label={label} className="flex min-h-10 flex-wrap items-center gap-2">
    <span aria-live="polite" className="text-sm tabular-nums text-text-sub">
      {`${count}건 선택`}
    </span>
    {count > 0 && (
      <>
        <Button variant="sub2" size="sm" onClick={onClear}>
          선택 해제
        </Button>
        <div className="ml-auto flex flex-wrap items-center gap-2">{children}</div>
      </>
    )}
  </div>
);

export default BulkBar;
