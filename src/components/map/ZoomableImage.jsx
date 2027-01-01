import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Minus, Plus, X } from "lucide-react";

const MIN_SCALE = 1;
const MAX_SCALE = 5;
const ZOOM_STEP = 0.5;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function pointerDistance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export default function ZoomableImage({ src, alt }) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const stageRef = useRef(null);
  const pointersRef = useRef(new Map());
  const dragRef = useRef(null);
  const pinchRef = useRef(null);
  const scaleRef = useRef(1);
  const offsetRef = useRef({ x: 0, y: 0 });

  scaleRef.current = scale;
  offsetRef.current = offset;

  const resetView = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    resetView();
    pointersRef.current.clear();
    dragRef.current = null;
    pinchRef.current = null;
  }, [resetView]);

  const applyScale = useCallback((nextScale) => {
    const next = clamp(Number(nextScale.toFixed(2)), MIN_SCALE, MAX_SCALE);
    setScale(next);
    if (next === MIN_SCALE) setOffset({ x: 0, y: 0 });
  }, []);

  const zoomBy = useCallback(
    (delta) => {
      applyScale(scaleRef.current + delta);
    },
    [applyScale],
  );

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") close();
      else if (event.key === "+" || event.key === "=") zoomBy(ZOOM_STEP);
      else if (event.key === "-" || event.key === "_") zoomBy(-ZOOM_STEP);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, zoomBy]);

  useEffect(() => {
    if (!open) return undefined;
    const stage = stageRef.current;
    if (!stage) return undefined;
    const onWheel = (event) => {
      event.preventDefault();
      const direction = event.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
      applyScale(scaleRef.current + direction);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [open, applyScale]);

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size === 2) {
      const [first, second] = [...pointersRef.current.values()];
      pinchRef.current = {
        distance: pointerDistance(first, second),
        scale: scaleRef.current,
      };
      dragRef.current = null;
      return;
    }
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      offsetX: offsetRef.current.x,
      offsetY: offsetRef.current.y,
    };
  };

  const onPointerMove = (event) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size === 2 && pinchRef.current) {
      const [first, second] = [...pointersRef.current.values()];
      const distance = pointerDistance(first, second);
      if (pinchRef.current.distance > 0) {
        applyScale(pinchRef.current.scale * (distance / pinchRef.current.distance));
      }
      return;
    }

    if (!dragRef.current || scaleRef.current === MIN_SCALE) return;
    setOffset({
      x: dragRef.current.offsetX + (event.clientX - dragRef.current.x),
      y: dragRef.current.offsetY + (event.clientY - dragRef.current.y),
    });
  };

  const onPointerUp = (event) => {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size < 2) pinchRef.current = null;
    if (pointersRef.current.size === 0) dragRef.current = null;
  };

  const onDoubleClick = () => {
    if (scaleRef.current > MIN_SCALE) resetView();
    else applyScale(2.5);
  };

  const controlClass =
    "flex h-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-foreground/90 backdrop-blur-sm transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-25";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open ${alt} full screen`}
        className="block w-full overflow-hidden rounded-[18px] border border-white/[0.07] bg-card/60 text-left"
      >
        <img src={src} alt={alt} className="h-auto w-full" decoding="async" />
        <span className="block px-3 py-2 text-center text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Tap to open full screen
        </span>
      </button>

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex flex-col bg-black"
              role="dialog"
              aria-modal="true"
              aria-label={alt}
            >
              <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    disabled={scale <= MIN_SCALE}
                    onClick={() => zoomBy(-ZOOM_STEP)}
                    className={`${controlClass} w-11`}
                  >
                    <Minus className="pointer-events-none h-4 w-4" strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    disabled={scale >= MAX_SCALE}
                    onClick={() => zoomBy(ZOOM_STEP)}
                    className={`${controlClass} w-11`}
                  >
                    <Plus className="pointer-events-none h-4 w-4" strokeWidth={1.7} />
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="Close park map"
                  onClick={close}
                  className={`${controlClass} gap-1.5 px-4 text-[11px] uppercase tracking-[0.14em]`}
                >
                  <X className="pointer-events-none h-3.5 w-3.5" strokeWidth={1.7} />
                  Close
                </button>
              </div>
              <div
                ref={stageRef}
                className="relative min-h-0 flex-1 touch-none overflow-hidden"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onDoubleClick={onDoubleClick}
              >
                <img
                  src={src}
                  alt={alt}
                  draggable={false}
                  className="absolute left-1/2 top-1/2 max-h-full max-w-full select-none"
                  style={{
                    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) scale(${scale})`,
                    transformOrigin: "center center",
                  }}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
