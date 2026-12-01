import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ChevronRight } from "lucide-react";
import { cx } from "@/component/client/ui/styles";

export type TreeNode = { id: string; label: string; icon?: ReactNode; children?: TreeNode[] };

type FlatNode = { node: TreeNode; level: number; parent: string | null };

/**
 * 접고 펼치는 계층 목록(부서 · 분류 · 폴더) — WAI-ARIA tree. 트리 전체가 Tab 한 번이고 ↑↓ 로 옮긴다, → 는 펼치거나 첫 자식으로, ← 는 접거나 부모로, Home · End, Enter · Space 는 누르기와 같이 고르고 펼치거나 접는다.
 * 자식이 있는 줄은 aria-expanded, 고르는 트리(onSelect)는 aria-selected. 누르면 고르고, 자식이 있으면 펼침도 바뀐다.
 * 두 단계까지면 Accordion · 묶은 목록이 더 쉽다.
 * <TreeView label="부서" nodes={depts} selected={dept} onSelect={setDept} defaultExpanded={["hq"]} />
 */
const TreeView = ({ nodes, label, selected, onSelect, defaultExpanded = [] }: {
  nodes: TreeNode[];
  label: string;
  selected?: string;
  onSelect?: (id: string) => void;
  defaultExpanded?: string[];
}) => {
  const [open, setOpen] = useState<Set<string>>(() => new Set(defaultExpanded));
  const [active, setActive] = useState<string | null>(null);
  const tree = useRef<HTMLUListElement>(null);
  const moved = useRef(false);
  const flat: FlatNode[] = [];
  const walk = (ns: TreeNode[], level: number, parent: string | null) => {
    for (const n of ns) {
      flat.push({ node: n, level, parent });
      if (n.children?.length && open.has(n.id)) walk(n.children, level + 1, n.id);
    }
  };
  walk(nodes, 1, null);
  const ids = flat.map((f) => f.node.id);
  const stop = active && ids.includes(active) ? active : selected && ids.includes(selected) ? selected : ids[0];
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    tree.current?.querySelector<HTMLElement>(`[data-tid="${CSS.escape(stop ?? "")}"]`)?.focus();
  });
  const toggle = (id: string, to?: boolean) =>
    setOpen((s) => {
      const n = new Set(s);
      if (to ?? !n.has(id)) n.add(id);
      else n.delete(id);
      return n;
    });
  const focusId = (id: string | undefined | null) => {
    if (!id) return;
    moved.current = true;
    setActive(id);
  };
  const onKey = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    const i = ids.indexOf(stop ?? "");
    const f = flat[i];
    if (!f) return;
    const kids = !!f.node.children?.length;
    const isOpen = open.has(f.node.id);
    const act: Record<string, () => void> = {
      ArrowDown: () => focusId(ids[i + 1]),
      ArrowUp: () => focusId(ids[i - 1]),
      Home: () => focusId(ids[0]),
      End: () => focusId(ids[ids.length - 1]),
      ArrowRight: () => (kids ? (isOpen ? focusId(ids[i + 1]) : toggle(f.node.id, true)) : undefined),
      ArrowLeft: () => (kids && isOpen ? toggle(f.node.id, false) : focusId(f.parent)),
      // Enter · Space 는 누르기와 같다 — 고르고, 자식이 있으면 펼치거나 접는다
      Enter: () => {
        if (kids) toggle(f.node.id);
        onSelect?.(f.node.id);
      },
      " ": () => {
        if (kids) toggle(f.node.id);
        onSelect?.(f.node.id);
      },
    };
    if (!act[e.key]) return;
    e.preventDefault();
    act[e.key]();
  };
  const item = (n: TreeNode, level: number): ReactNode => {
    const kids = !!n.children?.length;
    const isOpen = open.has(n.id);
    const sel = n.id === selected;
    return (
      <li
        key={n.id}
        role="treeitem"
        data-tid={n.id}
        aria-level={level}
        aria-expanded={kids ? isOpen : undefined}
        aria-selected={onSelect ? sel : undefined}
        tabIndex={n.id === stop ? 0 : -1}
        onClick={(e) => {
          e.stopPropagation();
          setActive(n.id);
          if (kids) toggle(n.id);
          onSelect?.(n.id);
        }}
        className="outline-none [&:focus-visible>div]:ring-2 [&:focus-visible>div]:ring-inset [&:focus-visible>div]:ring-line-focus"
      >
        <div
          style={{ paddingLeft: `${(level - 1) * 16 + 8}px` } as CSSProperties}
          className={cx("flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md pr-2 text-sm", sel ? "bg-bg-card font-semibold text-primary [background-image:linear-gradient(rgb(var(--primary)/0.1),rgb(var(--primary)/0.1))]" : "text-text-main hover:bg-bg-hover")}
        >
          <span aria-hidden className="flex h-4 w-4 shrink-0 items-center justify-center text-text-sub">
            {kids && <ChevronRight size={14} className={cx("transition-transform motion-reduce:transition-none", isOpen && "rotate-90")} />}
          </span>
          {n.icon && (
            <span aria-hidden className="flex shrink-0 text-text-sub">
              {n.icon}
            </span>
          )}
          <span className="min-w-0 truncate">{n.label}</span>
        </div>
        {kids && isOpen && <ul role="group">{n.children!.map((c) => item(c, level + 1))}</ul>}
      </li>
    );
  };
  return (
    <ul ref={tree} role="tree" aria-label={label} onKeyDown={onKey} className="flex flex-col">
      {nodes.map((n) => item(n, 1))}
    </ul>
  );
};

export default TreeView;
