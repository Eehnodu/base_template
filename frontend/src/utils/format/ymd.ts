/** 두 자리 숫자 — 3 → "03" */
export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Date → "YYYY-MM-DD" (그 지역 날짜) */
export const toYmd = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

/** "YYYY-MM-DD" → Date. 형식이 틀리거나 없는 날(2월 30일)이면 null */
export const fromYmd = (s?: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s ?? "");
  if (!m) return null;
  // new Date(y, …) 는 0 ~ 99 년을 1900 년대로 바꾼다 — setFullYear 로 연도를 그대로 넣는다
  const d = new Date(2000, 0, 1);
  d.setFullYear(+m[1], +m[2] - 1, +m[3]);
  d.setHours(0, 0, 0, 0);
  return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
};

/** 이번 달 "YYYY-MM" — MonthPicker max={thisMonth()} */
export const thisMonth = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
};
