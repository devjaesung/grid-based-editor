import type { Layout } from "../../types/gridTypes";
import { collideAny } from "./math";

export function gravityReflow(layout: Layout): Layout {
  const sorted = [...layout].sort((a, b) => a.x - b.x || a.y - b.y);
  const placed: Layout = [];

  for (const blk of sorted) {
    let y = blk.y;
    const candidate = { ...blk };

    while (y > 0) {
      candidate.y = y - 1;
      if (collideAny(candidate, placed)) break;
      y--;
    }
    candidate.y = y;
    placed.push(candidate);
  }
  return placed;
}
