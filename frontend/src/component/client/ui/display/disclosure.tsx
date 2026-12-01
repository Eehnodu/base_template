import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Disclosure 컴포넌트 Props
 *
 * @property title         제목 (누르면 펼치고 접는 단추)
 * @property children      펼쳐질 내용
 * @property defaultOpen   처음에 펼쳐 둘지 (기본 false)
 * @property open          열림을 밖에서 정할 때
 * @property onOpenChange  열림이 바뀔 때
 * @property level         제목 단계 h2 · h3 · h4 (기본 3)
 */
interface DisclosureProps {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  level?: 2 | 3 | 4;
}

/**
 * 접기 · 펼치기 하나 — 고급 설정 · 자세한 설명처럼 자주 안 보는 내용
 *
 * - 제목 단추에 aria-expanded. 접힌 내용은 지우지 않고 hidden 으로 숨긴다 (안에 쓴 값은 접었다 펴도 남는다)
 * - 같은 종류 여러 개는 Accordion
 * - 꼭 봐야 하는 정보 · 오류는 접어 두지 않는다
 *
 * @example
 * ```tsx
 * <Disclosure title="고급 설정">…</Disclosure>
 * ```
 */
const Disclosure = ({
  title,
  children,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  level = 3,
}: DisclosureProps) => {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const id = useId();
  const Heading = `h${level}` as "h2" | "h3" | "h4";

  const handleToggle = () => {
    if (openProp === undefined) setInner(!open);
    onOpenChange?.(!open);
  };

  return (
    <div className="border-b border-line">
      <Heading className="text-sm font-medium text-text-main">
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={handleToggle}
          className="flex min-h-11 w-full items-center justify-between gap-3 rounded py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus"
        >
          <span className="min-w-0">{title}</span>
          <ChevronDown
            aria-hidden
            className={`h-4 w-4 shrink-0 text-text-sub transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      </Heading>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        hidden={!open}
        className="pb-3 text-sm text-text-sub"
      >
        {children}
      </div>
    </div>
  );
};

export default Disclosure;
