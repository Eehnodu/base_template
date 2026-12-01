
export type MaskKind = "phone" | "bizNo" | "card";

/** 숫자만 남긴다 — 붙여넣은 "010 1234-5678" · "(02)123-4567" 정리 */
export const onlyDigits = (s: string) => s.replace(/\D/g, "");

/** 전화 — 010-1234-5678 · 010-123-4567 · 02-123-4567 · 02-1234-5678 · 031-123-4567 · 1588-1234 */
export const formatPhone = (raw: string) => {
  const d = onlyDigits(raw).slice(0, raw.replace(/\D/g, "").startsWith("02") ? 10 : 11);
  if (/^1[5-9]/.test(d) && d.length <= 8) return d.length > 4 ? `${d.slice(0, 4)}-${d.slice(4)}` : d;
  if (d.startsWith("02")) {
    const r = d.slice(2);
    if (!r) return d;
    if (r.length <= 3) return `02-${r}`;
    if (r.length <= 7) return `02-${r.slice(0, 3)}-${r.slice(3)}`;
    return `02-${r.slice(0, 4)}-${r.slice(4)}`;
  }
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}-${d.slice(3)}`;
  if (d.length <= 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
};

/** 사업자등록번호 — 123-45-67890 */
export const formatBizNo = (raw: string) => {
  const d = onlyDigits(raw).slice(0, 10);
  return [d.slice(0, 3), d.slice(3, 5), d.slice(5)].filter(Boolean).join("-");
};

/** 카드 번호 — 1234-5678-9012-3456 */
export const formatCard = (raw: string) => {
  return (onlyDigits(raw).slice(0, 16).match(/\d{1,4}/g) ?? []).join("-");
};

export const formatMask = (kind: MaskKind, raw: string) => (kind === "phone" ? formatPhone(raw) : kind === "bizNo" ? formatBizNo(raw) : formatCard(raw));
