// 조사 고르기 — '공지을(를)' 같은 글을 만들지 않는다. 낱말 끝소리(받침)를 보고 고른다

const JOSA = {
  "을/를": ["을", "를"],
  "이/가": ["이", "가"],
  "은/는": ["은", "는"],
  "와/과": ["과", "와"],
  "과/와": ["과", "와"],
  "으로/로": ["으로", "로"],
  "이라/라": ["이라", "라"],
  "이랑/랑": ["이랑", "랑"],
  "이나/나": ["이나", "나"],
  "아/야": ["아", "야"],
  "이에요/예요": ["이에요", "예요"],
  "이었/였": ["이었", "였"],
} as const;
export type JosaPair = keyof typeof JOSA;
/** 끝소리: 0 = 받침 없음, "ㄹ" = ㄹ 받침, 1 = 그 밖의 받침 */
type Coda = 0 | 1 | "ㄹ";
// 숫자를 한국어로 읽은 끝소리 — 영 일 이 삼 사 오 육 칠 팔 구
const DIGIT: Coda[] = [1, "ㄹ", 0, 1, 0, 0, 1, "ㄹ", "ㄹ", 0];
// 영문 글자 이름의 끝소리 — 엘 · 알 은 ㄹ, 엠 · 엔 은 받침, 나머지(에이 · 비 · 씨 … 에스 · 티 · 엑스)는 받침 없음
const LETTER: Record<string, Coda> = { l: "ㄹ", r: "ㄹ", m: 1, n: 1 };
const codaOf = (raw: string): Coda => {
  let s = raw.trim();
  // 끝의 괄호 덧붙임은 빼고 앞말에 맞춘다(거래처(본사) → 거래처), 따옴표 · 닫는 괄호 · 마침표는 건너뛴다
  for (let prev = ""; prev !== s; ) {
    prev = s;
    s = s.replace(/\s*\([^()]*\)$/, "").replace(/[\s"'”’」』》〉>\]}.,!?…·]+$/, "");
  }
  const ch = s.slice(-1);
  if (!ch) return 0;
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const jong = (code - 0xac00) % 28;
    return jong === 0 ? 0 : jong === 8 ? "ㄹ" : 1;
  }
  if (/\d/.test(ch)) {
    const run = /(\.?)(\d+)$/.exec(s)!;
    const digits = run[2];
    // 소수점 뒤 · 0 으로 시작하는 번호는 한 자리씩 읽는다(3.10 → 영, 007 → 칠). 아니면 수로 읽는다(10 → 십, 100 → 백, 1000 → 천, 10000 → 만, 1억 → 억)
    if (run[1] || digits.length === 1 || digits[0] === "0") return DIGIT[+ch];
    const zeros = digits.length - digits.replace(/0+$/, "").length;
    if (!zeros) return DIGIT[+ch];
    return zeros < 12 ? 1 : 0; // 십 · 백 · 천 · 만 · 억 은 받침, 조 는 받침 없음
  }
  if (/[A-Za-z]/.test(ch)) {
    const word = /[A-Za-z]+$/.exec(s)![0];
    // 대문자 줄임말 · 한 글자는 글자 이름으로 읽는다(ST → 에스티, 7B → 비)
    if (word.length === 1 || word === word.toUpperCase()) return LETTER[ch.toLowerCase()] ?? 0;
    // 영어 낱말 — 끝 철자로 짐작한다(추측 규칙): -l · -le → ㄹ(Google 구글), -m · -n · -ng → 받침, 모음 하나 뒤 -b · -c · -k · -p · -t → 받침(web 웹 · chat 챗), 그 밖은 받침 없음(test 테스트 · card 카드)
    const w = word.toLowerCase();
    if (/(?:l|le)$/.test(w)) return "ㄹ";
    if (/(?:m|n|ng)$/.test(w)) return 1;
    if (/(?:^|[^aeiou])[aeiou](?:b|c|ck|k|p|t)$/.test(w)) return 1;
    return 0;
  }
  return 0; // 그 밖의 글자(기호 · 한자 등)는 받침 없음으로 본다
};
/** 조사만 — pickJosa("거래처", "을/를") === "를" */
export const pickJosa = (word: string | number, pair: JosaPair) => {
  const coda = codaOf(String(word));
  const [withCoda, without] = JOSA[pair];
  if (pair === "으로/로" && coda === "ㄹ") return without;
  return coda ? withCoda : without;
};
/** 낱말 + 조사 — josa("거래처", "을/를") → "거래처를", josa("WM-ST127", "을/를") → "WM-ST127을", josa("서울", "으로/로") → "서울로" */
export const josa = (word: string | number, pair: JosaPair) => `${word}${pickJosa(word, pair)}`;
