import { useRef, useState } from "react";
import { X } from "lucide-react";
import { cx, RING, TOUCH, widthOf, restOf } from "@/component/client/ui/styles";
import { josa } from "@/utils/format/josa";

/**
 * 짧은 낱말 여러 개(태그 · 키워드 · 받는 사람 메일)를 쓰는 칸 — Enter · 쉼표로 더하고, 칩마다 "{태그} 삭제" 단추, 빈 칸에서 Backspace 는 마지막 칩을 지운다(포커스는 칸에 남는다).
 * 한글 조합 중 Enter 는 조합을 끝내는 데 쓴다(마지막 글자가 잘리지 않게). 같은 낱말은 두 번 넣지 않는다. 더하기 · 지우기 결과는 읽어 준다(role=status).
 * 정해진 보기에서 고르면 MultiSelect. 칸 폭은 바깥 틀에(className="w-80").
 * <TagInput aria-label="태그" value={tags} onChange={setTags} max={10} />
 */
const TagInput = ({ value, onChange, label = "태그", placeholder = "입력 후 Enter", max, maxLength = 30, disabled, invalid, id, className, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy }: {
  value: string[];
  onChange: (v: string[]) => void;
  /** 무엇인지 — 개수 안내 · 목록 이름에 쓴다 */
  label?: string;
  placeholder?: string;
  max?: number;
  maxLength?: number;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}) => {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const addAll = (raws: string[], rest = "") => {
    const next = [...value];
    const said: string[] = [];
    for (const raw of raws) {
      const t = raw.trim();
      if (!t) continue;
      if (next.includes(t)) {
        said.push(`${josa(t, "은/는")} 이미 있습니다`);
        continue;
      }
      if (max !== undefined && next.length >= max) {
        said.push(`${josa(label, "은/는")} ${max}개까지 넣을 수 있습니다`);
        break;
      }
      next.push(t);
      said.push(`${josa(t, "을/를")} 추가했습니다`);
    }
    if (next.length !== value.length) onChange(next);
    setText(rest);
    if (said.length) setMsg(said.join(". "));
  };
  const remove = (t: string) => {
    onChange(value.filter((x) => x !== t));
    setMsg(`${josa(t, "을/를")} 삭제했습니다`);
    input.current?.focus();
  };
  return (
    <div
      onClick={() => input.current?.focus()}
      className={cx(
        "flex min-h-10 flex-wrap items-center gap-1.5 rounded-md border bg-input-bg px-2 py-1 focus-within:ring-2",
        invalid ? "border-error focus-within:ring-error/20" : "border-input-border focus-within:border-line-focus focus-within:ring-line-focus/30",
        disabled && "opacity-50",
        widthOf(className),
        restOf(className),
      )}
    >
      {value.length > 0 && (
        <ul aria-label={`${label} ${value.length}개`} className="flex flex-wrap items-center gap-1.5">
          {value.map((t) => (
            <li key={t} className="inline-flex h-6 max-w-full items-center gap-0.5 rounded-md border border-line-strong bg-bg-sub pl-2 pr-0.5 text-sm text-text-main">
              <span className="truncate">{t}</span>
              <button type="button" aria-label={`${t} 삭제`} disabled={disabled} onClick={() => remove(t)} className={cx("relative flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-text-sub hover:bg-line/60 hover:text-text-main", RING, TOUCH)}>
                <X aria-hidden size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        ref={input}
        id={id}
        type="text"
        enterKeyHint="enter"
        autoComplete="off"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        maxLength={maxLength}
        value={text}
        placeholder={value.length ? undefined : placeholder}
        onChange={(e) => {
          const parts = e.target.value.split(",");
          if (parts.length > 1) addAll(parts.slice(0, -1), parts[parts.length - 1]);
          else setText(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || e.keyCode === 229) return; // 한글 조합 중 Enter 는 조합을 끝내는 데 쓴다(229: 조합 중 keydown 을 이렇게만 알리는 브라우저)
          if (e.key === "Enter") {
            e.preventDefault();
            addAll([text]);
          } else if (e.key === "Backspace" && !text && value.length) {
            e.preventDefault();
            remove(value[value.length - 1]);
          }
        }}
        className="h-7 min-w-[6rem] flex-1 bg-transparent text-base text-text-main outline-none placeholder:text-text-placeholder sm:text-sm"
      />
      <span role="status" className="sr-only">
        {msg}
      </span>
    </div>
  );
};

export default TagInput;
