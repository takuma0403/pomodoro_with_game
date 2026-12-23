import { COLORS } from "./theme";

/** モニターの大きさ（width / height はドット数、dotSize は1ドットのpx） */
export const MONITOR = {
  width: 56,
  height: 42,
  dotSize: 7,
  // 透明にすると前のコマが消えずに残るため、ページの背景色で塗る
  bgColor: COLORS.background,
};

export const centerX = (width: number) =>
  Math.floor((MONITOR.width - width) / 2);

export const centerY = (height: number) =>
  Math.floor((MONITOR.height - height) / 2);
