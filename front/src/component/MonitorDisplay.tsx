import { DotDisplay, type SceneObject } from "react-dotgame";
import { MONITOR } from "../utils/monitor";

type MonitorDisplayProps = {
  label: string;
  objects: SceneObject[];
};

export const MonitorDisplay = ({ label, objects }: MonitorDisplayProps) => (
  <div role="img" aria-label={label}>
    <DotDisplay
      {...MONITOR}
      objects={objects}
      style={{
        display: "block",
        margin: "0 auto",
        // 狭い画面では、縦横比を保って縮める
        maxWidth: "100%",
        height: "auto",
        imageRendering: "pixelated",
      }}
    />
  </div>
);
