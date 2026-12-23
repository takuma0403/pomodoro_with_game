import type { SpriteJSON } from "react-dotgame";
import { COLORS } from "../utils/theme";
import { toPixels, type Pixels } from "./pixelArt";

const COLOR = COLORS.accent;

// 上半分だけを描き、下半分は上下反転して作る。空白がガラスの内側
const UPPER_HALF = [
  ".####################.",
  "#....................#",
  ".####################.",
  "..#                #..",
  "..#                #..",
  "..#                #..",
  "..#                #..",
  "..#                #..",
  "..#                #..",
  "..#                #..",
  "..#                #..",
  "...#              #...",
  "...#              #...",
  "....#            #....",
  ".....#          #.....",
  "......##      ##......",
  "........#    #........",
  ".........#  #.........",
  ".........#  #.........",
];
const ROWS = [...UPPER_HALF, ...[...UPPER_HALF].reverse()];

const WIDTH = ROWS[0].length;
const HEIGHT = ROWS.length;
const NECK_Y = UPPER_HALF.length;
const CENTER_X = (WIDTH - 1) / 2;

// 満タンでもガラスの上端に少し隙間を空ける
const SAND_TOP_Y = 5;
// 下に溜まる砂の山の傾き
const PILE_SLOPE = 0.5;

// 粒は1ドット。くびれの2列を左右交互に落ちる
const GRAIN_COLUMNS = [Math.floor(CENTER_X), Math.ceil(CENTER_X)];
// 次の粒が落ちるまでの秒数。この幅の中でランダムに決める
const GRAIN_INTERVAL_SECONDS = { min: 0.15, max: 0.35 };
const GRAIN_FRAME_RATE = 20;
// 落ちる速さ（ドット/コマ）と加速（ドット/コマ²）
const GRAIN_SPEED = 0.4;
const GRAIN_ACCELERATION = 0.06;
// この数の粒で一巡する。左右交互が途切れないよう偶数にする
const GRAIN_COUNT = 64;

const getRandomIntervalFrames = () => {
  const { min, max } = GRAIN_INTERVAL_SECONDS;
  return Math.round((min + Math.random() * (max - min)) * GRAIN_FRAME_RATE);
};

// 各粒が落ち始めるコマと、一巡のコマ数
const GRAIN_START_FRAMES: number[] = [];
let grainCycleFrames = 0;
for (let i = 0; i < GRAIN_COUNT; i++) {
  GRAIN_START_FRAMES.push(grainCycleFrames);
  grainCycleFrames += getRandomIntervalFrames();
}

const distanceFromCenter = (x: number) => Math.abs(x - CENTER_X);

// 同じ色の縁と砂がくっついて見えないよう、縁に接する場所（斜めも含む）には砂を入れない
const isAwayFromGlass = ([x, y]: Pixels[number]) =>
  ROWS.slice(y - 1, y + 2).every((row) => !row.slice(x - 1, x + 2).includes("#"));

const inside = toPixels(ROWS, { " ": COLOR }).filter(isAwayFromGlass);

// 上の砂: くびれに近い行から埋める。同じ行は壁際からなので、中央から減っていく
const upperSand = inside
  .filter(([, y]) => y >= SAND_TOP_Y && y < NECK_Y)
  .sort(
    ([ax, ay], [bx, by]) =>
      by - ay || distanceFromCenter(bx) - distanceFromCenter(ax)
  );

// 下の砂: 底から埋める。中央ほど早く積もり、山の形になる
const pileHeight = ([x, y]: Pixels[number]) =>
  HEIGHT - y + distanceFromCenter(x) * PILE_SLOPE;
const lowerSand = inside
  .filter(([, y]) => y >= NECK_Y)
  .sort((a, b) => pileHeight(a) - pileHeight(b));

// 砂が積もる底面（一番下の砂の1つ下）
const FLOOR_Y = Math.max(...lowerSand.map(([, y]) => y)) + 1;

// くびれは縁との隙間を取れない細さなので、粒はくびれを抜けた所から見せる
const GRAIN_START_Y = Math.min(...lowerSand.map(([, y]) => y));

/** 砂の総量（ドット数） */
export const SAND_AMOUNT = upperSand.length;

export const glassSprite: SpriteJSON = {
  width: WIDTH,
  height: HEIGHT,
  frames: [{ pixels: toPixels(ROWS, { "#": COLOR }) }],
};

const getFallenSand = (remaining: number) =>
  lowerSand.slice(0, SAND_AMOUNT - remaining);

/** 上にremaining粒、下に残りの粒がある状態の砂を作る */
export const createSandSprite = (remaining: number): SpriteJSON => ({
  width: WIDTH,
  height: HEIGHT,
  frames: [
    {
      pixels: [...upperSand.slice(0, remaining), ...getFallenSand(remaining)],
    },
  ],
});

/** 落ちた粒が砂の山に着く位置（y座標） */
export const getGrainLandingY = (remaining: number) => {
  const pileTopY = getFallenSand(remaining)
    .filter(([x]) => GRAIN_COLUMNS.includes(x))
    .reduce((top, [, y]) => Math.min(top, y), FLOOR_Y);

  return Math.max(GRAIN_START_Y, pileTopY - 1);
};

const getGrainY = (age: number) =>
  GRAIN_START_Y +
  Math.floor(GRAIN_SPEED * age + (GRAIN_ACCELERATION * age ** 2) / 2);

/** くびれからlandingYまで、一粒ずつ落ち続けるアニメーションを作る */
export const createGrainSprite = (landingY: number): SpriteJSON => ({
  width: WIDTH,
  height: HEIGHT,
  frameRate: GRAIN_FRAME_RATE,
  frames: Array.from({ length: grainCycleFrames }, (_, frame) => ({
    pixels: GRAIN_START_FRAMES.flatMap((startFrame, i): Pixels => {
      // 一巡の終わりに出た粒は、次の周の頭でも続きを描く
      const age = (frame - startFrame + grainCycleFrames) % grainCycleFrames;
      const y = getGrainY(age);
      return y <= landingY
        ? [[GRAIN_COLUMNS[i % GRAIN_COLUMNS.length], y, COLOR]]
        : [];
    }),
  })),
});
