import { type CSSProperties, type ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import Button from "@/component/client/ui/form/button";
import { cx } from "@/component/client/ui/styles";

/**
 * 목록 | 상세 나눠 보기(메일 · 문의 · 상담). 넓은 화면(lg 1024px 이상)은 나란히, 좁은 화면은 하나만 — 상세를 열면 목록이 숨고(display:none — 키보드 · 읽기에서도 빠짐)
 * 상세 맨 위 '목록' 단추로 돌아온다. 고른 목록 줄에는 부르는 쪽이 aria-current 를 준다. 화면 폭 기준이다(Tailwind 컨테이너 쿼리 플러그인을 들이지 않았다).
 * <SplitView list={<ul>…</ul>} detail={sel ? <Detail id={sel} /> : null} showDetail={!!sel} onBack={() => setSel(null)} empty={<EmptyState compact title="문의를 고르세요" />} />
 */
const SplitView = ({ list, detail, showDetail, onBack, empty, listWidth = 320, backLabel = "목록", listLabel = "목록", detailLabel = "상세" }: {
  list: ReactNode;
  detail: ReactNode;
  /** 상세가 열렸는지(좁은 화면에서 무엇을 보일지) */
  showDetail: boolean;
  onBack: () => void;
  /** 넓은 화면에서 아무것도 안 골랐을 때 상세 자리 */
  empty?: ReactNode;
  listWidth?: number;
  backLabel?: string;
  listLabel?: string;
  detailLabel?: string;
}) => {
  return (
    <div className="flex min-h-0 min-w-0 gap-4" style={{ "--list-w": `${listWidth}px` } as CSSProperties}>
      <section aria-label={listLabel} className={cx("min-w-0 lg:block lg:w-[var(--list-w)] lg:shrink-0", showDetail ? "hidden" : "block w-full")}>
        {list}
      </section>
      <section aria-label={detailLabel} className={cx("min-w-0 flex-1", showDetail ? "block" : "hidden lg:block")}>
        {showDetail && (
          <Button variant="sub2" size="sm" leftIcon={<ChevronLeft aria-hidden size={16} />} onClick={onBack} className="mb-2 lg:hidden">
            {backLabel}
          </Button>
        )}
        {showDetail ? detail : empty}
      </section>
    </div>
  );
};

export default SplitView;
