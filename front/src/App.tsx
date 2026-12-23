import { useRef, useState } from "react";
import { Monitor } from "./component/Monitor";
import { PomodoroTimer, PomodoroTimerHandle } from "./component/PomodoroTimer";
import { PomodoroController } from "./component/PomodoroController";
import { ToDoMemoBox } from "./component/ToDoMemoBox";
import { Phase, Settings } from "./types/type";
import { requestNotificationPermission } from "./utils/notification";
import { clampVolume, loadSettings, saveSettings } from "./utils/settings";

import "./App.css";
import Header from "./component/Header";

function App() {
  const WORK_DURATION = 25 * 60;
  const BREAK_DURATION = 5 * 60;

  const timerRef = useRef<PomodoroTimerHandle>(null);

  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [seconds, setSeconds] = useState(0);
  const [phase, setPhase] = useState<Phase>("work-before");
  const [isRunning, setIsRunning] = useState(false);

  const handleStart = () => {
    // ユーザー操作中でないと、許可画面を出さないブラウザがある
    requestNotificationPermission();

    timerRef.current?.startTimer();
    setIsRunning(true);

    // 休憩が開始されたタイミングでアラームを止める、暫定処理
    if (phase === "break-before") {
      timerRef.current?.stopAlarm();
    }
  };

  const handlePause = () => {
    timerRef.current?.pauseTimer();
    setIsRunning(false);
  };

  const handleReset = () => {
    timerRef.current?.resetTimer();
    setIsRunning(false);
  };

  const handleVolumeChange = (volume: number) => {
    const newSettings = { ...settings, volume: clampVolume(volume) };
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  console.log("残り", seconds, "秒");
  console.log("now", phase);

  return (
    <>
      <Header settings={settings} onVolumeChange={handleVolumeChange} />
      <Monitor
        phase={phase}
        isRunning={isRunning}
        workRemainingRatio={seconds / WORK_DURATION}
      />
      <PomodoroTimer
        ref={timerRef}
        workDuration={WORK_DURATION}
        breakDuration={BREAK_DURATION}
        onSecondsChange={setSeconds}
        onPhaseChange={setPhase}
        volume={settings.volume / 100}
      />
      <PomodoroController
        phase={phase}
        isRunning={isRunning}
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
      />
      <div className="todo-area">
        <ToDoMemoBox phase={phase} />
      </div>
    </>
  );
}

export default App;
