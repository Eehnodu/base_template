/**
 * 안 읽음 표시 — 점(장식) + 숨은 글 '안 읽음'. 읽은 줄도 점 자리를 잡아 두어 읽음으로 바뀔 때 제목이 옆으로 밀리지 않는다.
 * 안 읽은 줄은 제목을 굵게 해 두 가지(점 · 굵기)로 알린다(색만이 아님). 줄 전체를 단추 · 링크로 두고 열면 읽음으로 바꾼다.
 * <button …><UnreadIndicator unread={!m.read} /><span className={cx(!m.read && "font-bold")}>{m.title}</span></button>
 */
const UnreadIndicator = ({ unread, label = "안 읽음" }: { unread: boolean; label?: string }) => {
  return (
    <span className="inline-flex w-2 shrink-0 items-center justify-center">
      {unread && (
        <>
          <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
          <span className="sr-only">{label}</span>
        </>
      )}
    </span>
  );
};

export default UnreadIndicator;
