import { type ReactNode } from "react";
import { cx } from "@/component/client/ui/styles";

/**
 * 긴 양식 · 상세의 맨 아래 단추 줄을 화면 아래에 붙여 둔다(sticky — 내용 끝에 오면 제자리). 글 흐름 안에 있어 마지막 내용을 가리지 않고, 읽는 순서도 내용 뒤다.
 * 휴대폰 홈 표시줄만큼 아래 여백을 둔다(safe-area). 단추는 오른쪽, 주 단추가 맨 오른쪽(Modal 과 같은 순서). status 는 왼쪽 글("3건 선택" · "담았습니다")로 읽어 준다.
 * <StickyActionBar status={dirty ? "바꾼 내용이 있습니다" : ""}><Button variant="sub2" onClick={cancel}>취소</Button><Button onClick={save}>저장</Button></StickyActionBar>
 */
const StickyActionBar = ({ children, status }: { children: ReactNode; status?: ReactNode }) => {
  return (
    <div data-sticky-bar="" className={cx("sticky bottom-0 flex flex-wrap items-center justify-end gap-2 border-t border-line bg-bg-card px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3", "z-20")}>
      <span role="status" className="mr-auto min-w-0 text-sm text-text-sub">
        {status}
      </span>
      {children}
    </div>
  );
};

export default StickyActionBar;
