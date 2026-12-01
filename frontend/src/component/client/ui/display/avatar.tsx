import { useState } from "react";
import { cx } from "@/component/client/ui/styles";
import { initials } from "@/utils/format/text";

const AV_SIZE = { sm: "h-6 w-6 text-xs", md: "h-8 w-8 text-xs", lg: "h-10 w-10 text-sm" } as const;

// 주 색(primary) 농도 · 중립만 쓴다 — 상태색(빨강 · 초록)을 사람 구분에 쓰면 상태처럼 읽힌다
const AV_TONE = [
  "bg-bg-sub text-text-main",
  "bg-bg-card text-primary [background-image:linear-gradient(rgb(var(--primary)/0.14),rgb(var(--primary)/0.14))]",
  "bg-line text-text-main",
  "bg-bg-card text-text-main [background-image:linear-gradient(rgb(var(--primary)/0.24),rgb(var(--primary)/0.24))]",
];

const toneOf = (name: string) => [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % AV_TONE.length;

/**
 * 사람 얼굴 · 머리글. 사진은 alt 에, 머리글은 aria-label 에 이름이 들어간다(머리글 글자는 두 번 읽히지 않게 숨김). 사진을 못 불러오면 머리글로 바뀐다.
 * 머리글 색은 이름에서 정해져 같은 사람은 늘 같은 색이다. 이름이 바로 옆에 글로 있으면 decorative 로 숨긴다(이름이 두 번 읽히지 않게).
 * <Avatar name="김하늘" src={u.photo} />
 */
const Avatar = ({ name, src, size = "md", decorative }: { name: string; src?: string; size?: keyof typeof AV_SIZE; decorative?: boolean }) => {
  const [broken, setBroken] = useState<string | null>(null);
  const hide = decorative ? { "aria-hidden": true as const } : {};
  if (src && broken !== src) return <img src={src} alt={decorative ? "" : name} onError={() => setBroken(src)} className={cx("shrink-0 rounded-full object-cover", AV_SIZE[size])} />;
  return (
    <span role={decorative ? undefined : "img"} aria-label={decorative ? undefined : name} {...hide} className={cx("inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold", AV_SIZE[size], AV_TONE[toneOf(name)])}>
      <span aria-hidden>{initials(name)}</span>
    </span>
  );
};

export default Avatar;
