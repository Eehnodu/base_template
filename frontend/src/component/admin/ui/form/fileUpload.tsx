import { useId, useState } from "react";
import { Upload } from "lucide-react";
import { acceptsFile, formatFileSize } from "@/utils/format/file";

/**
 * FileUpload 컴포넌트 Props
 *
 * @property onFiles   맞는 파일만 넘긴다
 * @property accept    받을 형식 (".pdf,.jpg,image/*")
 * @property maxSize   파일당 최대 크기(바이트)
 * @property multiple  여러 개
 * @property disabled  비활성
 * @property label     칸 안내 글
 * @property hint      형식 · 크기 안내 (없으면 accept · maxSize 로 만든다)
 */
interface FileUploadProps {
  onFiles: (files: File[]) => void;
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  disabled?: boolean;
  label?: string;
  hint?: string;
}

/**
 * 파일 올리기 칸 — 끌어다 놓거나 눌러서 고른다
 *
 * - 키보드로는 Tab 으로 가서 Enter · Space. 끌어 놓기만으로 되는 기능이 아니다 (누르기로도 고른다)
 * - 받을 형식 · 크기를 칸에 적고, 맞지 않는 파일은 이유를 알린다 (알림 자리는 처음부터 그려 둔다)
 * - 올리는 진행 · 실패 · 다시는 useUploadQueue + UploadQueue 로
 *
 * @example
 * ```tsx
 * const queue = useUploadQueue(uploadFile);
 * <FileUpload accept=".pdf,.jpg,.png" maxSize={10 * 1024 * 1024} multiple onFiles={queue.add} />
 * <UploadQueue items={queue.items} onRetry={queue.retry} onRemove={queue.remove} />
 * ```
 */
const FileUpload = ({
  onFiles,
  accept,
  maxSize,
  multiple = false,
  disabled = false,
  label = "파일을 끌어다 놓거나 눌러서 고르세요",
  hint,
}: FileUploadProps) => {
  const [over, setOver] = useState(false);
  const [rejected, setRejected] = useState<string[]>([]);
  const hintId = useId();

  const rule =
    hint ??
    [
      accept && `형식 ${accept.split(",").map((s) => s.trim()).join(" · ")}`,
      maxSize && `파일당 ${formatFileSize(maxSize)}까지`,
      multiple && "여러 개 가능",
    ]
      .filter(Boolean)
      .join(" · ");

  const take = (list: FileList | null) => {
    if (disabled) return;
    const files = [...(list ?? [])];
    const bad: string[] = [];
    if (!multiple && files.length > 1) bad.push("한 번에 한 파일만 올릴 수 있어 첫 파일만 받았습니다");
    const ok: File[] = [];
    for (const f of multiple ? files : files.slice(0, 1)) {
      if (!acceptsFile(f, accept)) bad.push(`${f.name}: 받지 않는 형식입니다`);
      else if (maxSize && f.size > maxSize) bad.push(`${f.name}: ${formatFileSize(maxSize)}보다 큽니다`);
      else ok.push(f);
    }
    setRejected(bad);
    if (ok.length) onFiles(ok);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label
        onDragEnter={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          take(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed px-6 py-6 text-center transition-colors focus-within:ring-2 focus-within:ring-line-focus ${
          over ? "border-line-focus bg-bg-active" : "border-line-strong"
        } ${disabled ? "cursor-not-allowed opacity-40" : `cursor-pointer ${over ? "" : "hover:bg-bg-hover"}`}`}
      >
        <input
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-describedby={rule ? hintId : undefined}
          onChange={(e) => {
            take(e.target.files);
            e.target.value = ""; // 같은 파일을 다시 골라도 받게
          }}
        />
        <Upload aria-hidden className="h-5 w-5 text-text-sub" />
        <span className="text-sm font-medium text-text-main">{label}</span>
        {rule && (
          <span id={hintId} className="text-xs text-text-sub">
            {rule}
          </span>
        )}
      </label>
      <div role="status" className="flex flex-col gap-0.5 text-xs text-error">
        {rejected.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
    </div>
  );
};

export default FileUpload;
