/** 파일 크기 글 — 1.5MB · 320KB · 12B */
export const formatFileSize = (bytes: number) => {
  if (bytes >= 1024 * 1024) return `${+(bytes / 1024 / 1024).toFixed(1)}MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)}KB`;
  return `${bytes}B`;
};

/** accept(".pdf,.jpg,image/*") 에 맞는 파일인지 — 확장자 · MIME · image/* 꼴. accept 가 없으면 모두 받는다 */
export const acceptsFile = (file: { name: string; type: string }, accept?: string) => {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .some((a) => {
      if (a.startsWith(".")) return name.endsWith(a);
      if (a.endsWith("/*")) return type.startsWith(a.slice(0, -1));
      return type === a;
    });
};
