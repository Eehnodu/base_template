/** 필수 표시 — 눈에는 *, 읽기 프로그램에는 '(필수)' */
const RequiredMark = () => (
  <>
    <span aria-hidden className="ml-0.5 text-error">
      *
    </span>
    <span className="sr-only">(필수)</span>
  </>
);

export default RequiredMark;
