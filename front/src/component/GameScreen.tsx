import { useGameLoop } from "react-dotgame";
import { useSceneObject } from "../hooks/useSceneObject";
import { createTextSprite } from "../sprites/pixelArt";
import { centerX } from "../utils/monitor";
import { COLORS } from "../utils/theme";
import { MonitorDisplay } from "./MonitorDisplay";

const titleSprite = createTextSprite("GAME", COLORS.text, 2);
const messageSprite = createTextSprite("COMING SOON", COLORS.accent);

// ゲーム本体ができるまでの仮画面
export const GameScreen = () => {
  const stage = useGameLoop();

  useSceneObject(stage, {
    id: "title",
    json: titleSprite,
    x: centerX(titleSprite.width),
    y: 10,
  });
  useSceneObject(stage, {
    id: "message",
    json: messageSprite,
    x: centerX(messageSprite.width),
    y: 27,
  });

  return <MonitorDisplay label="ゲーム（準備中）" objects={stage.objects} />;
};
