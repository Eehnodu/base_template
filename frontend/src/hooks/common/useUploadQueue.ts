import { useEffect, useRef, useState } from "react";

// 역할: 파일 올리기 목록 상태. 화면 부품(UploadQueue)은 admin · client 두 벌, 상태는 여기 한 곳

/** 올리기 목록의 한 줄 */
export type UploadItem = {
  id: string;
  file: File;
  /** 0 ~ 100 */
  progress: number;
  status: "uploading" | "done" | "error";
  error?: string;
};

/**
 * 한 파일을 올리는 함수. 끝나면 resolve, 실패하면 throw(오류 message 를 줄에 보인다).
 * onProgress 로 0 ~ 100 을 알리고, signal 이 멈추면(abort) 요청도 멈춘다.
 */
export type UploadFn = (
  file: File,
  onProgress: (percent: number) => void,
  signal: AbortSignal,
) => Promise<unknown>;

let uploadSeq = 0;

/**
 * 올리기 목록 상태
 *
 * - add 로 파일을 넣으면 파일마다 upload 를 부른다
 * - retry 는 실패한 줄만 처음부터 다시 올린다. 끝난 줄은 그대로 둔다
 * - remove · 화면을 떠날 때는 signal 로 올리기를 멈춘다 (upload 안에서 요청에 signal 을 넘긴다)
 *
 * @example
 * ```tsx
 * const queue = useUploadQueue((file, progress, signal) => uploadFile(file, progress, signal));
 * <FileUpload multiple onFiles={queue.add} />
 * <UploadQueue items={queue.items} onRetry={queue.retry} onRemove={queue.remove} />
 * ```
 */
export const useUploadQueue = (upload: UploadFn) => {
  const [items, setItems] = useState<UploadItem[]>([]);
  const uploadRef = useRef(upload);
  uploadRef.current = upload;
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const controllers = useRef(new Map<string, AbortController>());

  useEffect(() => {
    const all = controllers.current;
    return () => {
      for (const c of all.values()) c.abort();
      all.clear();
    };
  }, []);

  const patch = (id: string, next: Partial<UploadItem>) =>
    setItems((list) => list.map((x) => (x.id === id ? { ...x, ...next } : x)));

  const run = (id: string, file: File) => {
    controllers.current.get(id)?.abort();
    const controller = new AbortController();
    controllers.current.set(id, controller);
    patch(id, { progress: 0, status: "uploading", error: undefined });

    let request: Promise<unknown>;
    try {
      request = uploadRef.current(
        file,
        (percent) => {
          if (!controller.signal.aborted) {
            patch(id, { progress: Math.max(0, Math.min(100, percent)) });
          }
        },
        controller.signal,
      );
    } catch (err) {
      request = Promise.reject(err);
    }

    request
      .then(
        () => {
          if (!controller.signal.aborted) patch(id, { progress: 100, status: "done" });
        },
        (err: unknown) => {
          if (controller.signal.aborted) return;
          patch(id, {
            status: "error",
            error: err instanceof Error && err.message ? err.message : "올리지 못했습니다",
          });
        },
      )
      .finally(() => {
        if (controllers.current.get(id) === controller) controllers.current.delete(id);
      });
  };

  const add = (files: File[]) => {
    const next: UploadItem[] = files.map((file) => ({
      id: `upload-${++uploadSeq}`,
      file,
      progress: 0,
      status: "uploading",
    }));
    setItems((list) => [...list, ...next]);
    next.forEach((x) => run(x.id, x.file));
  };

  const retry = (id: string) => {
    const item = itemsRef.current.find((x) => x.id === id && x.status === "error");
    if (item) run(id, item.file);
  };

  const remove = (id: string) => {
    controllers.current.get(id)?.abort();
    controllers.current.delete(id);
    setItems((list) => list.filter((x) => x.id !== id));
  };

  return { items, add, retry, remove };
};
