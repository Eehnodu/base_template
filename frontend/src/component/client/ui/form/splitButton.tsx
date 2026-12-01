import { ChevronDown } from "lucide-react";
import Button from "@/component/client/ui/form/button";
import DropdownMenu from "@/component/client/ui/overlay/dropdownMenu";
import type { MenuItem } from "@/component/client/ui/overlay/dropdownMenu";
import { cx, RING, CONTROL_H, TOUCH } from "@/component/client/ui/styles";

/**
 * 주 동작 하나 + 비슷한 다른 동작 목록(저장 | 저장 후 새로 만들기 · 임시 저장). 왼쪽은 주 동작 단추, 오른쪽 화살표는 동작 메뉴(DropdownMenu — aria-haspopup=menu ·
 * aria-expanded · ↑↓ · Enter · Esc 와 Tab 으로 닫으면 화살표 단추로 돌아옴 · 바깥 누르면 닫힘). 다른 동작이 하나뿐이면 단추 두 개로 둔다.
 * <SplitButton label="저장" onClick={save} items={[{ label: "저장 후 새로 만들기", onSelect: saveNew }, { label: "임시 저장", onSelect: draft }]} />
 */
const SplitButton = ({ label, onClick, items, menuLabel, variant = "main", size = "md", loading, disabled }: {
  label: string;
  onClick: () => void;
  items: MenuItem[];
  /** 화살표 단추 · 메뉴 이름 — 기본 "{label} 다른 동작" */
  menuLabel?: string;
  variant?: "main" | "sub2";
  size?: "sm" | "md";
  loading?: boolean;
  disabled?: boolean;
}) => {
  const name = menuLabel ?? `${label} 다른 동작`;
  const primary = variant === "main";
  return (
    <div className="inline-flex shrink-0 items-stretch">
      <Button variant={variant} size={size} loading={loading} disabled={disabled} onClick={onClick} className="rounded-r-none">
        {label}
      </Button>
      <DropdownMenu
        items={items}
        label={name}
        align="end"
        trigger={
          <button
            type="button"
            aria-label={name}
            disabled={disabled || loading}
            className={cx(
              "relative inline-flex w-8 items-center justify-center rounded-md rounded-l-none transition disabled:cursor-not-allowed disabled:opacity-45",
              CONTROL_H[size],
              RING,
              TOUCH,
              primary ? "border-l border-text-inverse/30 bg-main text-text-inverse hover:bg-main-hover" : "-ml-px border border-line-strong text-text-main hover:bg-bg-hover",
            )}
          >
            <ChevronDown aria-hidden size={16} />
          </button>
        }
      />
    </div>
  );
};

export default SplitButton;
