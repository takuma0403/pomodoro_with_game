import type { SpriteJSON } from "react-dotgame";

export type Pixels = SpriteJSON["frames"][number]["pixels"];

const LETTER_GAP = 1;
const WORD_GAP = 3;

// 使う文字だけを定義している。文字を増やすときはここに追加する
const GLYPHS: Record<string, string[]> = {
  A: ["###", "#.#", "###", "#.#", "#.#"],
  C: ["###", "#..", "#..", "#..", "###"],
  E: ["###", "#..", "##.", "#..", "###"],
  G: ["####", "#...", "#.##", "#..#", "####"],
  I: ["#", "#", "#", "#", "#"],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  O: ["###", "#.#", "#.#", "#.#", "###"],
  S: ["###", "#..", "###", "..#", "###"],
};

/** 文字列の行をドットに変換する。paletteにない文字は透明になる */
export const toPixels = (
  rows: string[],
  palette: Record<string, string>
): Pixels =>
  rows.flatMap((row, y) =>
    [...row].flatMap((char, x): Pixels =>
      char in palette ? [[x, y, palette[char]]] : []
    )
  );

export const createTextSprite = (
  text: string,
  color: string,
  scale = 1
): SpriteJSON => {
  const pixels: Pixels = [];
  let cursorX = 0;

  for (const char of text) {
    if (char === " ") {
      cursorX += WORD_GAP;
      continue;
    }

    const glyph = GLYPHS[char];
    if (!glyph) throw new Error(`未定義の文字です: ${char}`);

    for (const [x, y] of toPixels(glyph, { "#": color })) {
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) {
          pixels.push([(cursorX + x) * scale + dx, y * scale + dy, color]);
        }
      }
    }
    cursorX += glyph[0].length + LETTER_GAP;
  }

  return {
    width: (cursorX - LETTER_GAP) * scale,
    height: 5 * scale,
    frames: [{ pixels }],
  };
};
