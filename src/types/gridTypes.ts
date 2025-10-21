export type GridCol = number;
export type GridRow = number;

export interface Block {
  id: string;
  x: GridCol;
  y: GridRow;
  w: number;
  h: number;
}

export interface GridSpec {
  columns: number;
  gutter: number;
  rowHeight: number;
  containerPadding: number;
}

export interface ViewportMeta {
  width: number;
}

export type Layout = Block[];
