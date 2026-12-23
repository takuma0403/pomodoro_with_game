import { useCallback, useEffect, useRef, useState } from "react";

const TICK_INTERVAL_MS = 250;

// 裏タブでsetIntervalが間引かれてもずれないよう、終了予定時刻から残り時間を求める
export function useTimer(initialSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const remainingMsRef = useRef(initialSeconds * 1000);
  const endAtRef = useRef<number | null>(null);

  const updateRemaining = useCallback((remainingMs: number) => {
    remainingMsRef.current = remainingMs;
    setSecondsLeft(Math.ceil(remainingMs / 1000));
  }, []);

  const tick = useCallback(() => {
    if (endAtRef.current === null) return;

    const remainingMs = Math.max(0, endAtRef.current - Date.now());
    if (remainingMs === 0) {
      endAtRef.current = null;
    }
    updateRemaining(remainingMs);
  }, [updateRemaining]);

  const pause = useCallback(() => {
    if (endAtRef.current !== null) {
      // 0にすると終了処理が動かないまま止まるため、最低1msは残す
      updateRemaining(Math.max(1, endAtRef.current - Date.now()));
      endAtRef.current = null;
    }
    setIsRunning(false);
  }, [updateRemaining]);

  const start = useCallback(() => {
    if (remainingMsRef.current <= 0) return;

    endAtRef.current = Date.now() + remainingMsRef.current;
    setIsRunning(true);
  }, []);

  const reset = useCallback((newTime?: number) => {
    pause();
    updateRemaining((newTime ?? initialSeconds) * 1000);
  }, [pause, updateRemaining, initialSeconds]);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(tick, TICK_INTERVAL_MS);
    document.addEventListener("visibilitychange", tick);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [isRunning, tick]);

  useEffect(() => {
    if (secondsLeft === 0) {
      pause();
    }
  }, [secondsLeft, pause]);

  return {
    secondsLeft,
    isRunning,
    start,
    pause,
    reset,
  };
}
