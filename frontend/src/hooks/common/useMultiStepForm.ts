import { useEffect, useRef, useState, type FormEvent } from "react";

/**
 * 3 ~ 5단계 입력 흐름의 상태 — 단계 사이에서 값이 남고(이전으로 가도 그대로), 다음은 그 단계 검사를 통과해야 간다. Stepper 와 함께 쓴다.
 * 단계를 옮기면 새 단계 제목(heading 을 준 요소)으로 포커스가 가서 어디인지 바로 읽힌다. "2/3단계"(progressText)를 제목 옆에 보인다.
 * form 의 onSubmit 에 submit(done) 을 주면 '다음'(type=submit)과 Enter 로 넘어가고, 마지막 단계에서 done(values) 를 부른다.
 * 지난 단계로만 바로 갈 수 있다(goTo) — 건너뛰어 앞으로 가지 않는다.
 * const f = useMultiStepForm({ steps: ["기본 정보", "담당자", "확인"], initial: { name: "", tel: "" }, validate: (s, v) => (s === 0 && !v.name ? { name: "이름을 입력하세요" } : null) });
 * <h2 {...f.heading}>{f.steps[f.step]}</h2> <Stepper {...f.stepper} /><form onSubmit={f.submit(save)}>…{!f.isFirst && <Button type="button" variant="sub2" onClick={f.back}>이전</Button>}<Button type="submit">{f.isLast ? "등록" : "다음"}</Button></form>
 */
export const useMultiStepForm = <T extends Record<string, unknown>>({ steps, initial, validate }: {
  steps: string[];
  initial: T;
  /** 그 단계의 칸 오류 — { 칸 이름: 오류 글 }, 없으면 null */
  validate?: (step: number, values: T) => Partial<Record<keyof T, string>> | null | undefined;
}) => {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const sending = useRef(false);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    headingRef.current?.focus({ preventScroll: false });
  }, [step]);
  const last = steps.length - 1;
  const go = (i: number) => {
    const to = Math.max(0, Math.min(last, i));
    if (to === step) return;
    moved.current = true;
    setErrors({});
    setStep(to);
  };
  const check = () => {
    const e = validate?.(step, values) ?? {};
    const bad = Object.values(e).some(Boolean);
    setErrors(bad ? e : {});
    return !bad;
  };
  const next = () => {
    if (!check()) return false;
    go(step + 1);
    return true;
  };
  return {
    step,
    steps,
    values,
    errors,
    isFirst: step === 0,
    isLast: step === last,
    /** 값 일부를 바꾼다 — f.set({ name }) */
    set: (patch: Partial<T>) => setValues((v) => ({ ...v, ...patch })),
    next,
    back: () => go(step - 1),
    /** 지난 단계로 — 앞으로는 next 로만 간다 */
    goTo: (i: number) => (i < step ? go(i) : undefined),
    stepper: { steps, current: step },
    progressText: `${step + 1}/${steps.length}단계`,
    /** 단계 제목 요소에 펼쳐 준다 — 단계를 옮기면 여기로 포커스 */
    heading: { ref: headingRef, tabIndex: -1, className: "outline-none" },
    /** 마지막 단계를 보내는 중인지 — 보내기 단추에 loading 으로 준다 */
    submitting,
    submit: (done: (values: T) => void | Promise<unknown>) => (e: FormEvent) => {
      e.preventDefault();
      if (step < last) return void next();
      // 보내는 동안 다시 누르거나 Enter 를 쳐도 두 번 보내지 않는다
      if (sending.current || !check()) return;
      const r = done(values);
      if (!(r instanceof Promise)) return;
      sending.current = true;
      setSubmitting(true);
      r.finally(() => {
        sending.current = false;
        setSubmitting(false);
      }).catch(() => {
        /* 실패 알림은 부르는 쪽(done)이 한다 */
      });
    },
  };
};
