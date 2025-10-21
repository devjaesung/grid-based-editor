import { Grid } from "./components/grid/Grid";
import type { GridSpec, Layout } from "./types/gridTypes";
import { gravityReflow } from "./components/grid/reflow";

const spec: GridSpec = {
  columns: 12,
  gutter: 16,
  rowHeight: 8,
  containerPadding: 16,
};

const initial: Layout = gravityReflow([
  { id: "A", x: 0, y: 0, w: 6, h: 20 },
  { id: "B", x: 6, y: 0, w: 6, h: 10 },
  { id: "C", x: 6, y: 10, w: 3, h: 10 },
  { id: "D", x: 9, y: 10, w: 3, h: 6 },
]);

export default function App() {
  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Grid Editor — Step 1</h1>
      <Grid spec={spec} layout={initial} />
    </div>
  );
}
