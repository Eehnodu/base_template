import type { ReactNode } from "react";
import Modal from "@/component/client/ui/feedback/modal";
import { useLeaveGuard } from "@/hooks/common/useLeaveGuard";

/**
 * 저장하지 않은 변경이 있으면 떠나기 전에 Modal 로 한 번 묻는다. 바꾼 것이 없으면 묻지 않는다
 *
 * - 화면 안 링크(<a href> · Link) 누르기는 저절로 붙잡는다
 * - 단추로 떠나는 곳(취소 · 서랍 닫기 · navigate)은 guard 로 감싼다
 * - 창 닫기 · 새로고침은 브라우저가 묻는다 (beforeunload)
 * - 브라우저 뒤로 가기 단추는 막지 못한다 — 화면 안 링크 · 단추만 막는다
 * - 자동 저장 화면은 쓰지 않는다. 대신 '저장 중 · 저장됨 · 저장 실패'를 글로 보인다
 *
 * @example
 * ```tsx
 * const leave = useUnsavedChanges(isDirty);
 * <Button variant="sub2" onClick={() => leave.guard(() => navigate(-1))}>취소</Button>
 * {leave.dialog}
 * ```
 */
export const useUnsavedChanges = (
  dirty: boolean,
  description: ReactNode = "나가면 바꾼 내용이 사라집니다.",
) => {
  const { guard, asking, confirm, cancel } = useLeaveGuard(dirty);

  const dialog = (
    <Modal
      open={asking}
      onClose={cancel}
      title="저장하지 않고 나갈까요?"
      description={description}
      primaryText="나가기"
      primaryVariant="danger"
      onPrimary={confirm}
      secondaryText="취소"
      onSecondary={cancel}
    />
  );

  return { guard, dialog, asking };
};
