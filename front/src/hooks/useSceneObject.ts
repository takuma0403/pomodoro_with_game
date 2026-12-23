import { useEffect } from "react";
import {
  useSprite,
  type SceneObjectConfig,
  type SpriteJSON,
  type useGameLoop,
} from "react-dotgame";

type Stage = Pick<
  ReturnType<typeof useGameLoop>,
  "addObject" | "removeObject"
>;

type SceneObjectOptions = Required<
  Pick<SceneObjectConfig, "id" | "x" | "y">
> &
  Pick<SceneObjectConfig, "z" | "visible"> & { json: SpriteJSON };

/** スプライトを画面に置く。jsonは再描画のたびに作り直さないこと */
export const useSceneObject = (
  { addObject, removeObject }: Stage,
  { id, json, x, y, z, visible }: SceneObjectOptions
) => {
  const sprite = useSprite(json);

  useEffect(() => {
    addObject({ id, sprite, x, y, z, visible });
    return () => removeObject(id);
  }, [addObject, removeObject, id, sprite, x, y, z, visible]);
};
