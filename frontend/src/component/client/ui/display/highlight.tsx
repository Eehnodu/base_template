import { escapeRegExp } from "@/utils/format/text";

/**
 * 검색 결과 글에서 검색어를 강조한다 — mark 요소(뜻이 함께 읽힌다), 바탕색과 굵기 두 가지로(색만이 아님). 띄어 쓴 낱말은 각각 찾고, 대소문자는 가리지 않는다.
 * 어떤 글자를 쳐도(괄호 · 별표 등) 안전하다. ComboBox 목록처럼 이미 고른 줄을 칠하는 부품 안에는 쓰지 않는다.
 * <Highlight text={row.name} query={q} />
 */
const Highlight = ({ text, query, className }: { text: string; query: string; className?: string }) => {
  const terms = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp);
  if (!terms.length) return <span className={className}>{text}</span>;
  const parts = text.split(new RegExp(`(${terms.join("|")})`, "gi"));
  return (
    <span className={className}>
      {parts.map((p, i) =>
        i % 2 ? (
          <mark key={i} className="rounded-md bg-primary/15 font-semibold text-text-main">
            {p}
          </mark>
        ) : (
          p
        ),
      )}
    </span>
  );
};

export default Highlight;
