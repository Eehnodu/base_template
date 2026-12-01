import { Plus } from "lucide-react";
import Avatar from "@/component/client/ui/display/avatar";
import IconButton from "@/component/client/ui/form/iconButton";
import { cx } from "@/component/client/ui/styles";

const AV_PLUS = { sm: "h-6 w-6 text-xs", md: "h-8 w-8 text-xs", lg: "h-10 w-10 text-sm" } as const;

/**
 * 여러 사람 얼굴을 겹쳐 max 명까지, 나머지는 '+N'. 묶음 전체가 이름 하나("김하늘, 이도윤, 박서준 외 2명")를 가진 그림이라 하나씩 읽히지 않는다. 겹친 얼굴은 카드색 테두리로 나뉜다.
 * onAdd 를 주면 옆에 '참여자 추가' 단추.
 * <AvatarGroup people={members} max={3} onAdd={invite} />
 */
const AvatarGroup = ({ people, max = 3, size = "md", onAdd, addLabel = "참여자 추가" }: { people: { name: string; src?: string }[]; max?: number; size?: "sm" | "md" | "lg"; onAdd?: () => void; addLabel?: string }) => {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  const name = `${shown.map((p) => p.name).join(", ")}${rest > 0 ? ` 외 ${rest}명` : ""}`;
  return (
    <span className="inline-flex items-center gap-2">
      <span role="img" aria-label={name} className="flex -space-x-2">
        {shown.map((p, i) => (
          <span key={`${p.name}${i}`} className="rounded-full ring-2 ring-bg-card">
            <Avatar name={p.name} src={p.src} size={size} decorative />
          </span>
        ))}
        {rest > 0 && <span className={cx("inline-flex items-center justify-center rounded-full bg-bg-sub font-semibold tabular-nums text-text-sub ring-2 ring-bg-card", AV_PLUS[size])}>{`+${rest}`}</span>}
      </span>
      {onAdd && <IconButton aria-label={addLabel} icon={<Plus size={16} />} size="sm" variant="outline" onClick={onAdd} className="rounded-full" />}
    </span>
  );
};

export default AvatarGroup;
