import {
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, X } from "lucide-react";
import { useFloating } from "@/hooks/common/useFloating";

/**
 * MultiSelect 컴포넌트 Props
 *
 * @property value             고른 값들
 * @property onChange          고른 값이 바뀔 때 (보기 순서대로 넘긴다)
 * @property options           { label, value } 보기
 * @property placeholder       아무것도 안 골랐을 때 글 (기본 "선택")
 * @property chips             고른 것을 아래에 칩으로 보일지 (기본 true). 거르기 줄처럼 높이가 늘면 안 되는 곳은 false
 * @property disabled          비활성
 * @property error             오류 테두리 + aria-invalid
 * @property id                단추 id
 * @property className         바깥 틀 클래스 (폭)
 * @property aria-label        칸 이름 (보이는 이름표가 없을 때)
 * @property aria-labelledby   이름표 요소 id
 * @property aria-describedby  도움말 · 오류 요소 id
 */
interface MultiSelectProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
  chips?: boolean;
  disabled?: boolean;
  error?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}

const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus";

/**
 * 여러 개 고르기 — 보기 5개 이상에서 여러 개를 고를 때
 *
 * - 보기가 4개 이하면 Checkbox 를 펼쳐 둔다
 * - 단추를 누르면 체크 목록이 펼쳐지고, 고른 것은 단추 안에 이름으로(넘치면 …) · 아래에 칩으로(칩마다 '빼기' 단추)
 * - 키보드: ↓ ↑ Enter Space 로 열고, ↑↓ · Home · End 로 옮기고 Space · Enter 로 고르기 · 빼기, Esc · Tab 으로 닫는다 (포커스는 단추에 남는다)
 *
 * @example
 * ```tsx
 * <MultiSelect aria-label="담당 부서" value={departments} onChange={setDepartments} options={departmentOptions} />
 * ```
 */
const MultiSelect = ({
  value,
  onChange,
  options,
  placeholder = "선택",
  chips = true,
  disabled = false,
  error = false,
  id,
  className = "",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
}: MultiSelectProps) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  const countId = useId();
  const { style } = useFloating(open, button, list, () => setOpen(false), { matchWidth: true });
  const picked = options.filter((o) => value.includes(o.value));

  const show = () => {
    if (disabled) return;
    setActive(0);
    setOpen(true);
  };

  const toggle = (v: string) => {
    const next = value.includes(v) ? value.filter((x) => x !== v) : [...value, v];
    onChange(options.filter((o) => next.includes(o.value)).map((o) => o.value));
  };

  const handleKeyDown = (e: ReactKeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    const last = options.length - 1;
    const keys: Record<string, () => void> = {
      Escape: () => setOpen(false),
      ArrowDown: () => setActive((a) => Math.min(last, a + 1)),
      ArrowUp: () => setActive((a) => Math.max(0, a - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => options[active] && toggle(options[active].value),
      " ": () => options[active] && toggle(options[active].value),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        ref={button}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && options[active] ? `${listId}-${active}` : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={[ariaDescribedBy, countId].filter(Boolean).join(" ")}
        aria-invalid={error || undefined}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={handleKeyDown}
        className={`flex h-10 w-full items-center justify-between gap-2 rounded-md border bg-input-bg px-3 text-left text-sm text-text-main transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${RING} ${
          error ? "border-error" : open ? "border-line-focus" : "border-input-border hover:border-line-strong"
        }`}
      >
        <span className={`min-w-0 flex-1 truncate ${picked.length ? "" : "text-text-placeholder"}`}>
          {picked.length ? picked.map((o) => o.label).join(", ") : placeholder}
        </span>
        {picked.length > 0 && (
          <span
            aria-hidden
            className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium tabular-nums text-text-inverse"
          >
            {picked.length}
          </span>
        )}
        <span id={countId} className="sr-only">
          {picked.length}개 선택
        </span>
        <ChevronDown
          aria-hidden
          className={`h-4 w-4 shrink-0 text-text-placeholder transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {chips && picked.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {picked.map((o) => (
            <span
              key={o.value}
              className="inline-flex items-center gap-1 rounded-md border border-line bg-bg-sub py-0.5 pl-2 pr-0.5 text-xs text-text-main"
            >
              {o.label}
              <button
                type="button"
                aria-label={`${o.label} 빼기`}
                disabled={disabled}
                onClick={() => toggle(o.value)}
                className={`rounded p-0.5 text-text-sub hover:bg-bg-hover hover:text-text-main ${RING}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {open &&
        createPortal(
          <ul
            ref={list}
            id={listId}
            role="listbox"
            aria-multiselectable="true"
            // 포털이어도 React 이벤트는 단추 쪽 부모(표 줄 onRowClick 등)로 번진다
            onClick={(e) => e.stopPropagation()}
            style={{ ...style, maxHeight: Math.min(288, Number(style.maxHeight) || 288) }}
            className="fixed z-60 overflow-auto rounded-md border border-line bg-surface-raised p-1 shadow-lg"
          >
            {options.map((o, i) => {
              const on = value.includes(o.value);
              return (
                <li
                  key={o.value}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={on}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => toggle(o.value)}
                  className={`flex cursor-pointer items-center gap-2 rounded px-3 py-2 text-sm text-text-main ${
                    i === active ? "bg-bg-hover" : ""
                  }`}
                >
                  <span
                    aria-hidden
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      on ? "border-primary bg-primary text-text-inverse" : "border-line-strong"
                    }`}
                  >
                    {on && <Check className="h-3 w-3" />}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{o.label}</span>
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </div>
  );
};

export default MultiSelect;
