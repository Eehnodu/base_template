import { useEffect, useRef, useState } from "react";
import Modal from "@/component/client/ui/feedback/modal";

/**
 * 정해진 시간 뒤 로그아웃되는 프로젝트(보안 요구)에서 끝나기 warnBefore(기본 2분) 전에 남은 시간과 '로그인 유지'를 묻는 창
 * (role=alertdialog — 제목과 남은 시간을 이어 읽는다, WCAG 2.2.1. conventions.md "401과 세션 만료").
 *
 * - '로그인 유지' · Esc 는 onExtend(Promise 면 끝날 때까지 처리 중 — 두 단추 모두 막힘, 실패하면 창 안에 오류 글과 함께 '로그인 유지'로 포커스), '로그아웃'은 onLogout
 * - 시간이 다 되면 onExpire 를 한 번 부르고 창이 '로그아웃되었습니다'로 바뀌어 '다시 로그인' 단추로 포커스가 간다
 * - 끝남은 내부 상태로 붙잡아 둔다 — onExpire 에서 세션을 지워 expiresAt 이 사라져도 창이 남고, 사람이 '다시 로그인'(또는 Esc)을 누를 때까지 그대로다. 끝난 뒤에는 갱신을 멈춘다. 경고 시점 전에는 1초마다 깨우지 않는다
 * - 연장에 성공하면 부르는 쪽이 expiresAt 을 늦춘다 — 그러면 창이 닫힌다. 다시 로그인해 새 expiresAt(미래)이 오면 처음 상태로 돌아간다
 *
 * @example
 * ```tsx
 * <SessionTimeoutModal expiresAt={session?.exp} onExtend={refresh} onLogout={logout} onExpire={() => setSession(null)} onLogin={() => navigate("/login")} />
 * ```
 */
const SessionTimeoutModal = ({
  expiresAt,
  warnBefore = 120_000,
  onExtend,
  onLogout,
  onExpire,
  onLogin,
}: {
  /** 로그아웃되는 때(ms, Date.now() 기준). 없으면 아무것도 안 한다 */
  expiresAt: number | null | undefined;
  warnBefore?: number;
  onExtend: () => void | Promise<unknown>;
  onLogout: () => void;
  onExpire?: () => void;
  onLogin: () => void;
}) => {
  const [now, setNow] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // 끝남은 붙잡아 둔다 — onExpire 가 세션을 지워 expiresAt 이 없어져도 '로그아웃되었습니다' 창이 남게
  const [ended, setEnded] = useState(false);
  const loginRef = useRef<HTMLButtonElement>(null);
  const keepRef = useRef<HTMLButtonElement>(null);
  const expireRef = useRef(onExpire);
  expireRef.current = onExpire;

  useEffect(() => {
    // 새 세션(미래의 끝 시각)이 오면 끝남을 푼다
    if (expiresAt && expiresAt > Date.now()) setEnded(false);
  }, [expiresAt]);

  const left = expiresAt ? expiresAt - now : Infinity;
  const inWarn = left <= warnBefore;

  useEffect(() => {
    if (!expiresAt || ended) return; // 끝난 뒤에는 갱신을 멈춘다
    setNow(Date.now());
    // 경고 시점까지 많이 남았으면 1초마다 깨우지 않고 그때까지 한 번에 기다린다
    const untilWarn = expiresAt - warnBefore - Date.now();
    if (!inWarn && untilWarn > 1000) {
      const t = setTimeout(() => setNow(Date.now()), untilWarn);
      return () => clearTimeout(t);
    }
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [expiresAt, ended, warnBefore, inWarn]);

  const expired = ended || left <= 0;
  const open = ended || (!!expiresAt && left <= warnBefore);

  useEffect(() => {
    if (!expired || ended) return;
    setEnded(true);
    expireRef.current?.();
  }, [expired, ended]);

  useEffect(() => {
    if (ended) loginRef.current?.focus();
  }, [ended]);

  // 연장이 실패하면 처리 중에 꺼졌던 '로그인 유지' 단추로 포커스를 돌려준다 — 창 밖으로 포커스가 빠지지 않게
  useEffect(() => {
    if (failed && !busy) keepRef.current?.focus();
  }, [failed, busy]);

  const handleExtend = async () => {
    setFailed(false);
    const r = onExtend();
    if (!(r instanceof Promise)) return;
    setBusy(true);
    try {
      await r;
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const sec = Math.max(0, Math.ceil(left / 1000));
  const mm = Math.floor(sec / 60);
  const ss = sec % 60;

  if (expired) {
    return (
      <Modal
        open={open}
        alert
        onClose={onLogin}
        closeOnOverlay={false}
        title="로그아웃되었습니다"
        description="오래 사용하지 않아 안전을 위해 로그아웃했습니다. 다시 로그인하세요."
        buttonCount={1}
        primaryText="다시 로그인"
        onPrimary={onLogin}
        primaryRef={loginRef}
      />
    );
  }

  return (
    <Modal
      open={open}
      alert
      onClose={handleExtend}
      closeOnOverlay={false}
      title="곧 자동으로 로그아웃됩니다"
      description={
        <>
          {`${mm ? `${mm}분 ` : ""}${ss}초 뒤 로그아웃됩니다. 계속 쓰려면 '로그인 유지'를 누르세요.`}
          {failed && (
            <span role="alert" className="mt-2 block text-error">
              로그인을 유지하지 못했습니다. 다시 시도하세요
            </span>
          )}
        </>
      }
      primaryText="로그인 유지"
      onPrimary={handleExtend}
      primaryLoading={busy}
      primaryRef={keepRef}
      secondaryText="로그아웃"
      onSecondary={onLogout}
    />
  );
};

export default SessionTimeoutModal;
