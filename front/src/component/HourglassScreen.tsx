import { useMemo } from "react";
import { useGameLoop } from "react-dotgame";
import { useSceneObject } from "../hooks/useSceneObject";
import {
  createGrainSprite,
  createSandSprite,
  getGrainLandingY,
  glassSprite,
  SAND_AMOUNT,
} from "../sprites/hourglass";
import { centerX, centerY } from "../utils/monitor";
import { MonitorDisplay } from "./MonitorDisplay";

const X = centerX(glassSprite.width);
const Y = centerY(glassSprite.height);

type HourglassScreenProps = {
  /** 上に残っている砂の割合（0〜1） */
  remainingRatio: number;
  isFlowing: boolean;
};

export const HourglassScreen = ({
  remainingRatio,
  isFlowing,
}: HourglassScreenProps) => {
  const stage = useGameLoop();
  const remaining = Math.ceil(remainingRatio * SAND_AMOUNT);
  const sandSprite = useMemo(() => createSandSprite(remaining), [remaining]);
  const landingY = getGrainLandingY(remaining);
  const grainSprite = useMemo(() => createGrainSprite(landingY), [landingY]);

  useSceneObject(stage, {
    id: "grain",
    json: grainSprite,
    x: X,
    y: Y,
    z: 0,
    visible: isFlowing,
  });
  useSceneObject(stage, { id: "sand", json: sandSprite, x: X, y: Y, z: 1 });
  useSceneObject(stage, { id: "glass", json: glassSprite, x: X, y: Y, z: 2 });

  return <MonitorDisplay label="砂時計" objects={stage.objects} />;
};
