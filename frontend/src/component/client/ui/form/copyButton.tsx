import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import Button from "@/component/client/ui/form/button";
import { cx } from "@/component/client/ui/styles";

/**
 * 글(주소 · 코드 · 계좌번호)을 클립보드에 복사한다. 되면 단추 글이 2초 동안 '복사됨' + 체크로 바뀌고 읽어 준다(role=status). 두 글 중 긴 쪽 폭을 잡아 두어 단추 폭이 그대로다.
 * 복사가 막히면(권한 · 오래된 브라우저) 단추 옆에 오류 글(role=alert)을 남겨 직접 골라 복사하게 한다. 다시 누르면 지운다.
 * <CopyButton text={order.no} aria-label="주문 번호 복사" />
 */
const CopyButton = ({ text, label = "복사", doneLabel = "복사됨", variant = "sub2", size = "sm", "aria-label": ariaLabel }: {
  text: string;
  label?: string;
  doneLabel?: string;
  variant?: "sub1" | "sub2";
  size?: "sm" | "md";
  /** 무엇을 복사하는지 — 같은 화면에 복사 단추가 여럿이면 꼭 준다(예: "주문 번호 복사") */
  "aria-label"?: string;
}) => {
  const [done, setDone] = useState(false);
  const [said, setSaid] = useState("");
  const [failed, setFailed] = useState(false);
  // 복사할 때마다 바뀐다 — '복사됨' 2초를 처음부터 다시 세고, 상태 글을 비웠다 다시 채워 같은 글도 다시 읽히게
  const [round, setRound] = useState(0);
  useEffect(() => {
    if (!done) return;
    const show = setTimeout(() => setSaid("복사했습니다"), 50);
    const t = setTimeout(() => {
      setDone(false);
      setSaid(""); // 비워 둬야 다음 복사 때 같은 글 '복사했습니다'가 다시 읽힌다
    }, 2000);
    return () => {
      clearTimeout(show);
      clearTimeout(t);
    };
  }, [done, round]);
  const copy = async () => {
    setFailed(false);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard");
      await navigator.clipboard.writeText(text);
      setSaid("");
      setDone(true);
      setRound((r) => r + 1);
    } catch {
      setSaid("");
      setFailed(true);
    }
  };
  return (
    <>
      <Button variant={variant} size={size} aria-label={ariaLabel} leftIcon={done ? <Check aria-hidden size={14} /> : <Copy aria-hidden size={14} />} onClick={copy}>
        {/* 이름은 늘 label — 보이는 두 글은 겹쳐 폭만 잡고(읽지 않음), '복사됨'이 보이는 동안에도 접근 이름이 남는다. 결과는 role=status 로 읽는다 */}
        <span className="sr-only">{label}</span>
        <span aria-hidden className="grid">
          <span className={cx("[grid-area:1/1]", done && "invisible")}>{label}</span>
          <span className={cx("[grid-area:1/1]", !done && "invisible")}>{doneLabel}</span>
        </span>
      </Button>
      <span role="status" className="sr-only">
        {said}
      </span>
      <span role="alert" className="text-xs text-error">
        {failed ? "복사하지 못했습니다. 글을 직접 골라 복사하세요" : ""}
      </span>
    </>
  );
};

export default CopyButton;
