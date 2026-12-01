// 역할: 2026-12-02 더한 공통 컴포넌트(입력 · 표시 · 상태)가 함께 쓰는 모양 값. 높이는 base 기준(md 40px = h-10)

/** 클래스 이어 붙이기 — 거짓 값은 뺀다 */
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** 키보드 포커스 링 (design.md 8절) */
export const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus";

/** 단추 · 칸 높이 — InputBox · SelectBox · Button 과 같다 */
export const CONTROL_H = { sm: "h-8", md: "h-10", lg: "h-12" } as const;

/** 터치 화면에서 작은 단추의 누르는 자리를 44px 로 넓힌다 (보이는 크기는 그대로, 요소에 relative 필요) */
export const TOUCH =
  "[@media(pointer:coarse)]:before:absolute [@media(pointer:coarse)]:before:inset-x-0 [@media(pointer:coarse)]:before:top-1/2 [@media(pointer:coarse)]:before:h-11 [@media(pointer:coarse)]:before:-translate-y-1/2 [@media(pointer:coarse)]:before:content-['']";

/** 입력 칸 바탕 — InputBox 와 같은 테두리 · 배경 · 글자 */
export const FIELD =
  "w-full rounded-md border border-input-border bg-input-bg px-3 text-base text-text-main sm:text-sm placeholder:text-text-placeholder outline-none transition-colors hover:border-line-strong focus:border-line-focus disabled:cursor-not-allowed disabled:opacity-40";

/** 칸 이름표 */
export const LABEL = "text-sm font-medium text-text-main";

/** 오류 칸 테두리 */
export const INVALID = "border-error hover:border-error focus:border-error";

/** 칸 아래 한 줄 알림 — 늘 그려 두고(aria-live) 글만 바꾼다. 칸 아래에 떠서(absolute) 글이 생겨도 같은 줄이 밀리지 않는다 */
export const UNDER = "pointer-events-none absolute left-0 top-full mt-1 w-max max-w-[20rem] text-xs leading-4";

export type Tone = "neutral" | "success" | "warning" | "error" | "info" | "primary";

/** 상태 칩 · 표시 색 — 토큰만 쓴다 */
export const TONE: Record<Tone, string> = {
  neutral: "border-line-strong text-text-sub bg-bg-card",
  success: "border-success/60 text-success bg-success-bg",
  warning: "border-warning/60 text-warning bg-warning-bg",
  error: "border-error/60 text-error bg-error-bg",
  info: "border-info/60 text-info bg-info-bg",
  primary: "border-primary text-text-inverse bg-primary",
};

const WIDTH_TOKEN = /^(?:(?:sm|md|lg|xl|2xl):)?(?:w-|max-w-|min-w-|flex-1|flex-none|shrink|grow|basis-)/;
/** className 에서 폭 클래스만 — 바깥 틀에 준다 (없으면 w-full) */
export const widthOf = (c?: string) =>
  (c ?? "")
    .split(/\s+/)
    .filter((x) => WIDTH_TOKEN.test(x))
    .join(" ") || "w-full";
/** className 에서 폭 말고 나머지 — 칸 자체에 준다 */
export const restOf = (c?: string) =>
  (c ?? "")
    .split(/\s+/)
    .filter((x) => x && !WIDTH_TOKEN.test(x))
    .join(" ");

