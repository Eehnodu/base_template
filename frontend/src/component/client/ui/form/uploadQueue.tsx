import { AlertCircle, FileText, RotateCw, X } from "lucide-react";
import ProgressBar from "@/component/client/ui/feedback/progressBar";
import type { UploadItem } from "@/hooks/common/useUploadQueue";
import { formatFileSize } from "@/utils/format/file";

/**
 * UploadQueue 컴포넌트 Props
 *
 * @property items     useUploadQueue 의 items
 * @property onRetry   실패한 줄 다시 올리기
 * @property onRemove  줄 빼기 (올리는 중이면 멈춘다)
 */
interface UploadQueueProps {
  items: UploadItem[];
  onRetry: (id: string) => void;
  onRemove?: (id: string) => void;
}

const ICON_BUTTON =
  "flex h-8 w-8 items-center justify-center rounded text-text-sub hover:bg-bg-hover hover:text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus";

/**
 * 올리기 목록 — 파일마다 한 줄(이름 · 크기 · 진행 막대 또는 '실패 · 이유')
 *
 * - 실패한 줄에만 '다시 시도'. 위에 완료 · 실패 · 올리는 중 개수(role=status)
 * - 줄 높이와 단추 자리는 상태가 바뀌어도 그대로다. 단추 이름에 파일 이름이 들어간다 ("영수증.jpg 다시 시도")
 */
const UploadQueue = ({ items, onRetry, onRemove }: UploadQueueProps) => {
  if (!items.length) return null;
  const countOf = (status: UploadItem["status"]) => items.filter((x) => x.status === status).length;

  return (
    <div className="flex flex-col gap-2">
      <div role="status" className="text-xs tabular-nums text-text-sub">
        완료 {countOf("done")} · 실패 {countOf("error")} · 올리는 중 {countOf("uploading")}
      </div>
      <ul className="flex flex-col divide-y divide-line rounded-lg border border-line">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 px-3 py-2">
            <FileText aria-hidden className="h-4 w-4 shrink-0 text-text-sub" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex min-w-0 items-center gap-2 text-sm">
                <span className="min-w-0 flex-1 truncate text-text-main" title={item.file.name}>
                  {item.file.name}
                </span>
                <span className="shrink-0 text-xs tabular-nums text-text-placeholder">
                  {formatFileSize(item.file.size)}
                </span>
              </div>
              <div className="flex h-4 items-center">
                {item.status === "error" ? (
                  <span className="flex min-w-0 items-center gap-1 text-xs font-medium text-error">
                    <AlertCircle aria-hidden className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">실패 · {item.error}</span>
                  </span>
                ) : (
                  <ProgressBar
                    className="w-full"
                    label={item.file.name}
                    value={item.progress}
                    tone={item.status === "done" ? "success" : "main"}
                  />
                )}
              </div>
            </div>
            <div className="flex w-[4.25rem] shrink-0 justify-end gap-1">
              {item.status === "error" && (
                <button
                  type="button"
                  aria-label={`${item.file.name} 다시 시도`}
                  onClick={() => onRetry(item.id)}
                  className={ICON_BUTTON}
                >
                  <RotateCw className="h-4 w-4" />
                </button>
              )}
              {onRemove && (
                <button
                  type="button"
                  aria-label={`${item.file.name} 빼기`}
                  onClick={() => onRemove(item.id)}
                  className={ICON_BUTTON}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UploadQueue;
