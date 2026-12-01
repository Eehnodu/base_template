import { useState, type ReactNode } from "react";
import Disclosure from "@/component/client/ui/display/disclosure";

/**
 * Accordion 컴포넌트 Props
 *
 * @property items        { id, title, content } 목록
 * @property multiple     여러 개를 함께 펼칠 수 있는지 (기본 false — 하나를 펼치면 앞의 것이 접힌다)
 * @property defaultOpen  처음에 펼쳐 둘 id
 * @property level        제목 단계 h2 · h3 · h4 (기본 3)
 */
interface AccordionProps {
  items: { id: string; title: ReactNode; content: ReactNode }[];
  multiple?: boolean;
  defaultOpen?: string[];
  level?: 2 | 3 | 4;
}

/**
 * 같은 종류의 접기 여러 개 — 자주 묻는 질문 · 설정 묶음
 *
 * @example
 * ```tsx
 * <Accordion items={[{ id: "pay", title: "결제는 언제 되나요?", content: "…" }]} />
 * ```
 */
const Accordion = ({ items, multiple = false, defaultOpen = [], level = 3 }: AccordionProps) => {
  const [open, setOpen] = useState<string[]>(defaultOpen);

  const handleChange = (id: string, next: boolean) =>
    setOpen((prev) => {
      if (!next) return prev.filter((x) => x !== id);
      return multiple ? [...prev, id] : [id];
    });

  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <Disclosure
          key={item.id}
          level={level}
          title={item.title}
          open={open.includes(item.id)}
          onOpenChange={(next) => handleChange(item.id, next)}
        >
          {item.content}
        </Disclosure>
      ))}
    </div>
  );
};

export default Accordion;
