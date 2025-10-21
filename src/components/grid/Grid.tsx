import { useEffect, useRef, useState } from "react";
import type { GridSpec, Layout } from "../../types/gridTypes";
import { blockRectPx } from "./math";

type Props = {
  spec: GridSpec;
  layout: Layout;
  showOverlay?: boolean;
  className?: string;
};

export function Grid({
  spec,
  layout,
  showOverlay = true,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full ${className}`}
      style={{ minHeight: 400 }}
    >
      {/* overlay columns */}
      {showOverlay && width > 0 && (
        <OverlayColumns spec={spec} containerWidth={width} />
      )}

      {/* blocks */}
      {width > 0 &&
        layout.map((b) => {
          const rect = blockRectPx(b, spec, width);
          return (
            <div
              key={b.id}
              className="absolute rounded-md border border-gray-300 bg-white shadow-sm"
              style={{
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
              }}
              tabIndex={0}
            >
              {/* placeholder content */}
              <div className="h-full w-full p-2 text-sm text-gray-600 select-none">
                {b.id} — {b.w}×{b.h}
              </div>
            </div>
          );
        })}
    </div>
  );
}

function OverlayColumns({
  spec,
  containerWidth,
}: {
  spec: GridSpec;
  containerWidth: number;
}) {
  const { columns, gutter, containerPadding } = spec;
  const { colWidth } = colsForOverlay(spec, containerWidth);
  return (
    <div className="pointer-events-none absolute inset-0 opacity-30">
      <div
        className="absolute top-0 bottom-0"
        style={{ left: containerPadding, right: containerPadding }}
      >
        <div className="flex h-full">
          {Array.from({ length: columns }).map((_, i) => (
            <div
              key={i}
              className="h-full"
              style={{
                width: colWidth,
                marginRight: i < columns - 1 ? gutter : 0,
                background:
                  "repeating-linear-gradient(0deg, rgba(59,130,246,0.1), rgba(59,130,246,0.1) 1px, transparent 1px, transparent 8px)",
                outline: "1px dashed rgba(59,130,246,0.25)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function colsForOverlay(spec: GridSpec, containerWidth: number) {
  const { columns, gutter, containerPadding } = spec;
  const inner = containerWidth - containerPadding * 2;
  const colWidth = (inner - gutter * (columns - 1)) / columns;
  return { colWidth };
}
