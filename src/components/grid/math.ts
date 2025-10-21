import type { Block, GridSpec } from "../../types/gridTypes";

export const colsToPx = (
  col: number,
  cols: number,
  containerWidth: number,
  gutter: number,
  padding: number
) => {
  const inner = containerWidth - padding * 2;
  const colWidth = (inner - gutter * (cols - 1)) / cols;
  const left = padding + col * (colWidth + gutter);
  return { left, colWidth };
};

export const blockRectPx = (
  b: Block,
  spec: GridSpec,
  containerWidth: number
) => {
  const { columns, gutter, rowHeight, containerPadding } = spec;
  const { left, colWidth } = colsToPx(
    b.x,
    columns,
    containerWidth,
    gutter,
    containerPadding
  );
  const width = b.w * colWidth + (b.w - 1) * gutter;
  const top = b.y * rowHeight;
  const height = b.h * rowHeight; // you can add vertical gutters if desired
  return { left, top, width, height };
};

// Hit helpers
export const blocksOverlap = (a: Block, b: Block) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

export const collideAny = (candidate: Block, all: Block[], ignoreId?: string) =>
  all.some((b) => b.id !== ignoreId && blocksOverlap(candidate, b));
