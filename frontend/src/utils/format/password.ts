const STRENGTH = ["매우 약함", "약함", "보통", "강함", "매우 강함"] as const;

/**
 * 비밀번호 강도 짐작(0 ~ 4)과 고칠 점 — 길이 · 글자 종류 · 반복 · 이어진 글자 · 흔한 낱말만 보는 간단한 계산이다(zxcvbn 같은 추정기가 아님, 새 라이브러리를 들이지 않았다).
 * 실제로 막는 규칙(최소 길이 등)은 서버가 정하고 칸 오류로 알린다. 이 값은 사람에게 보여 주는 안내용이다.
 */
export const passwordStrength = (pw: string): { score: 0 | 1 | 2 | 3 | 4; label: string; tips: string[] } => {
  if (!pw) return { score: 0, label: "", tips: [] };
  const tips: string[] = [];
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(pw)).length;
  let s = 0;
  if (pw.length >= 8) s++;
  else tips.push("8자 이상으로 늘리세요");
  if (pw.length >= 12) s++;
  if (kinds >= 3) s++;
  else tips.push("영문 · 숫자 · 기호를 섞으세요");
  if (kinds === 4 && pw.length >= 10) s++;
  if (/(.)\1{2,}/.test(pw) || /0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|password|admin/i.test(pw)) {
    s = Math.min(s, 1);
    tips.push("같은 글자 반복 · 이어진 글자 · 흔한 낱말을 빼세요");
  }
  const score = Math.min(4, s) as 0 | 1 | 2 | 3 | 4;
  return { score, label: STRENGTH[score], tips };
};
