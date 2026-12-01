import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { isOverlayOpen } from "@/hooks/common/useOverlay";

/**
 * SearchField 컴포넌트 Props
 *
 * @property value             검색어
 * @property onChange          글자가 바뀔 때 (값을 넘긴다)
 * @property onSearch          Enter · 지우기 때 (눌러서 찾는 화면). 입력하는 대로 거르면 onChange 만 쓴다
 * @property placeholder       흐린 안내 글 — 무엇으로 찾는지 ("제목 · 작성자")
 * @property shortcut          true 면 `/` 키로 칸에 간다
 * @property disabled          비활성
 * @property id                칸 id
 * @property className         바깥 틀 클래스 (폭: "w-full md:w-64")
 * @property aria-label        칸 이름 (기본 "검색")
 * @property aria-describedby  도움말 요소 id
 */
interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  shortcut?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus";

/**
 * 검색 칸
 *
 * - 돋보기 · 지우기(X) 단추. Enter 로 검색, Esc 로 지운다 (빈 칸이면 Esc 는 감싼 창이 받는다)
 * - 지우면 포커스가 칸으로 돌아온다. 지우기 단추 자리는 늘 비워 두어 글을 쓰기 시작해도 칸 폭이 그대로다
 * - 한글 조합 중 Enter 는 검색하지 않는다
 * - shortcut 이면 `/` 로 칸에 간다. 다른 칸에서 쓰는 중이거나 모달 · 서랍이 열린 동안은 반응하지 않는다
 * - 검색 결과가 0건이면 EmptyState 제목에 검색어를 넣고 '검색어 지우기' 단추를 둔다
 *
 * @example
 * ```tsx
 * <SearchField value={keyword} onChange={setKeyword} onSearch={handleSearch} placeholder="제목 · 작성자" className="w-full md:w-64" />
 * ```
 */
const SearchField = ({
  value,
  onChange,
  onSearch,
  placeholder = "검색",
  shortcut = false,
  disabled = false,
  id,
  className = "",
  "aria-label": ariaLabel = "검색",
  "aria-describedby": ariaDescribedBy,
}: SearchFieldProps) => {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!shortcut) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      if (isOverlayOpen()) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("input, textarea, select, [contenteditable='true'], [role='combobox']")) return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shortcut]);

  const handleClear = () => {
    onChange("");
    onSearch?.("");
    input.current?.focus();
  };

  return (
    <div role="search" className={`relative ${className}`}>
      <Search
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-placeholder"
      />
      <input
        ref={input}
        id={id}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-keyshortcuts={shortcut ? "/" : undefined}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Enter") {
            e.preventDefault();
            onSearch?.(value);
          } else if (e.key === "Escape" && value) {
            e.preventDefault();
            handleClear();
          }
        }}
        className="h-10 w-full rounded-md border border-input-border bg-input-bg pl-9 pr-9 text-base text-text-main outline-none transition-colors placeholder:text-text-placeholder hover:border-line-strong focus:border-line-focus disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
      />
      {value && !disabled && (
        <button
          type="button"
          aria-label="검색어 지우기"
          onClick={handleClear}
          className={`absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-text-sub hover:bg-bg-hover hover:text-text-main ${RING}`}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

export default SearchField;
