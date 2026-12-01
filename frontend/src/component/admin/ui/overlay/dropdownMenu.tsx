import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Check, Ellipsis } from "lucide-react";
import { mergeRefs, refOf, useFloating } from "@/hooks/common/useFloating";

/** 메뉴 한 줄. "divider" 는 나눔 줄 */
export type MenuItem =
  | {
      label: string;
      onSelect: () => void;
      icon?: ReactNode;
      danger?: boolean;
      disabled?: boolean;
      /** 지금 고른 것(넘치는 탭의 '더 보기' 목록 등) — aria-current 와 체크 표시. 메뉴 안에서 값을 하나 고르는 라디오형 메뉴가 필요하면 role=menuitemradio + aria-checked 로 따로 만든다 */
      current?: boolean;
    }
  | "divider";

/**
 * DropdownMenu 컴포넌트 Props
 *
 * @property items    메뉴 항목 배열
 * @property label    메뉴 이름. trigger 가 없을 때 '…' 단추의 aria-label 도 된다 (줄마다 대상을 넣는다: "공지 3 더 보기")
 * @property trigger  메뉴를 여는 단추. 없으면 '…' 아이콘 단추
 * @property align    "end"(단추 오른쪽 끝에 맞춤, 기본) | "start"
 */
interface DropdownMenuProps {
  items: MenuItem[];
  label?: string;
  trigger?: ReactElement;
  align?: "start" | "end";
}

const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus";

/**
 * 동작 메뉴 (드롭다운 · 더 보기)
 *
 * - 값을 고르는 칸이 아니다 (그건 SelectBox)
 * - trigger 를 안 주면 '…' 아이콘 단추. 표 줄의 '더 보기' 메뉴로 그대로 쓴다 (줄 클릭으로 번지지 않는다)
 * - 키보드: Enter · Space · ↓ 로 열면 첫 항목, ↑ 는 마지막 항목. ↑↓ · Home · End 로 옮기고, 글자를 치면 그 글자로 시작하는 항목으로. Esc · Tab 으로 닫으면 단추로 돌아온다
 * - 되돌리기 어려운 항목(삭제)은 onSelect 에서 확인 Modal 을 연다
 *
 * @example
 * ```tsx
 * <DropdownMenu
 *   label={`${row.title} 더 보기`}
 *   items={[{ label: "수정", onSelect: () => edit(row) }, "divider", { label: "삭제", danger: true, onSelect: () => setDeleteTarget(row) }]}
 * />
 * ```
 */
const DropdownMenu = ({ items, label = "더 보기", trigger, align = "end" }: DropdownMenuProps) => {
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState<"first" | "last">("first");
  const anchor = useRef<HTMLElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const id = useId();
  const { style, placed } = useFloating(open, anchor, menu, () => setOpen(false), { align });

  const menuItems = () => [
    ...(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ??
      []),
  ];

  const openAt = (where: "first" | "last") => {
    setStart(where);
    setOpen(true);
  };

  useEffect(() => {
    if (!open || !placed) return;
    const els = [
      ...(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ??
        []),
    ];
    (start === "last" ? els[els.length - 1] : els[0])?.focus({ preventScroll: true });
  }, [open, placed, start]);

  const closeBack = () => {
    setOpen(false);
    anchor.current?.focus();
  };

  const pick = (item: Exclude<MenuItem, "divider">) => {
    if (item.disabled) return;
    closeBack();
    item.onSelect();
  };

  const handleMenuKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    const els = menuItems();
    const i = els.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => els[(n + els.length) % els.length]?.focus();
    const keys: Record<string, () => void> = {
      ArrowDown: () => go(i + 1),
      ArrowUp: () => go(i - 1),
      Home: () => go(0),
      End: () => go(els.length - 1),
      // Esc 는 메뉴만 닫는다 — 감싼 Modal 은 그대로 (useOverlay 는 defaultPrevented 를 본다)
      Escape: closeBack,
      Tab: closeBack,
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
      return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.trim()) {
      const ch = e.key.toLowerCase();
      for (let k = 1; k <= els.length; k += 1) {
        const el = els[(i + k) % els.length];
        if ((el.textContent ?? "").trim().toLowerCase().startsWith(ch)) {
          el.focus();
          return;
        }
      }
    }
  };

  const t = (trigger ?? (
    <button
      type="button"
      aria-label={label}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-sub transition-colors hover:bg-bg-hover hover:text-text-main ${RING}`}
    >
      <Ellipsis className="h-4 w-4" />
    </button>
  )) as ReactElement<Record<string, unknown>>;

  return (
    <>
      {cloneElement(t, {
        ref: mergeRefs<HTMLElement>(refOf(t), anchor),
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? id : undefined,
        onKeyDown: (e: ReactKeyboardEvent) => {
          (t.props.onKeyDown as ((e: ReactKeyboardEvent) => void) | undefined)?.(e);
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openAt(e.key === "ArrowUp" ? "last" : "first");
          }
        },
        // 줄 클릭(Table onRowClick)으로 번지지 않게
        onClick: (e: ReactMouseEvent) => {
          e.stopPropagation();
          (t.props.onClick as ((e: ReactMouseEvent) => void) | undefined)?.(e);
          if (open) setOpen(false);
          else openAt("first");
        },
      })}
      {open &&
        createPortal(
          <ul
            ref={menu}
            id={id}
            data-float=""
            role="menu"
            aria-label={label}
            style={style}
            onKeyDown={handleMenuKeyDown}
            onClick={(e) => e.stopPropagation()}
            className="fixed z-60 min-w-[10rem] max-w-[calc(100vw-16px)] overflow-auto rounded-md border border-line bg-surface-raised p-1 shadow-lg"
          >
            {items.map((item, i) =>
              item === "divider" ? (
                <li key={`divider-${i}`} role="separator" className="my-1 h-px bg-line" />
              ) : (
                <li key={item.label} role="none">
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={-1}
                    aria-disabled={item.disabled || undefined}
                    aria-current={item.current || undefined}
                    onClick={() => pick(item)}
                    onMouseEnter={(e) => {
                      if (!item.disabled) e.currentTarget.focus();
                    }}
                    className={`flex w-full items-center gap-2 whitespace-nowrap rounded px-3 py-2 text-left text-sm outline-none focus:bg-bg-hover ${
                      item.disabled
                        ? "cursor-not-allowed text-text-disabled"
                        : item.danger
                          ? "text-error"
                          : "text-text-main"
                    }`}
                  >
                    {(item.icon || item.current) && (
                      <span aria-hidden className="flex h-4 w-4 shrink-0 items-center justify-center">
                        {item.current ? <Check className="h-3.5 w-3.5" /> : item.icon}
                      </span>
                    )}
                    {item.label}
                  </button>
                </li>
              ),
            )}
          </ul>,
          document.body,
        )}
    </>
  );
};

export default DropdownMenu;
