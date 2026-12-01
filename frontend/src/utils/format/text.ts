
/** 정규식 특수 글자를 글자 그대로 — 사용자가 친 검색어로 RegExp 를 만들 때 */
export const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** 이름 머리글 — 한글 세 글자 이상은 뒤 두 글자(김하늘 → 하늘), 영문은 낱말 첫 글자 둘(Mina Park → MP) */
export const initials = (name: string) => {
  const s = name.trim();
  if (!s) return "?";
  if (/^[가-힣]+$/.test(s)) return s.length >= 3 ? s.slice(-2) : s;
  const words = s.split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : s.slice(0, 2)).toUpperCase();
};
