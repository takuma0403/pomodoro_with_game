import { Phase } from "../types/type";
import { GameScreen } from "./GameScreen";
import { HourglassScreen } from "./HourglassScreen";

type MonitorProps = {
  phase: Phase;
  isRunning: boolean;
  /** 作業時間の残りの割合（0〜1） */
  workRemainingRatio: number;
};

export const Monitor = ({
  phase,
  isRunning,
  workRemainingRatio,
}: MonitorProps) => {
  switch (phase) {
    case "work-before":
      return <HourglassScreen remainingRatio={1} isFlowing={false} />;
    case "work-running":
      return (
        <HourglassScreen
          remainingRatio={workRemainingRatio}
          isFlowing={isRunning}
        />
      );
    case "break-before":
      return <HourglassScreen remainingRatio={0} isFlowing={false} />;
    case "break-running":
      return <GameScreen />;
  }
};
