/**
 * Attach only to the stable, untransformed showroom artwork wrapper.
 * Single passive pointer stream, IntersectionObserver + ResizeObserver + MutationObserver,
 * coalesced rAF loop that halts when settled, automatic reduced-motion and touch-device guard.
 */
export function attachShowroomDepth(root: HTMLElement): () => void {
  const precision = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };

  let inView = !("IntersectionObserver" in window);
  let active = false;
  let disposed = false;
  let raf = 0;
  let x = 0;
  let y = 0;
  let toX = 0;
  let toY = 0;
  let last = 0;
  let box: DOMRect | null = null;

  const limits = (v: number) => Math.max(-1, Math.min(1, v));

  const reset = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    x = 0;
    y = 0;
    toX = 0;
    toY = 0;
    last = 0;
    box = null;
    root.style.removeProperty("--lm-x");
    root.style.removeProperty("--lm-y");
  };

  const update = () => {
    if (disposed) return;
    active =
      inView &&
      !document.hidden &&
      precision.matches &&
      !reduced.matches &&
      root.dataset.motion !== "paused";
    root.toggleAttribute("data-lm-active", active);
    if (!active) reset();
  };

  const tick = (t: number) => {
    raf = 0;
    if (!active) return;
    const alpha = 1 - Math.exp(-(last ? Math.min(t - last, 50) : 16) / 72);
    last = t;
    x += (toX - x) * alpha;
    y += (toY - y) * alpha;
    const done = Math.abs(toX - x) + Math.abs(toY - y) < 0.001;
    if (done) {
      x = toX;
      y = toY;
      last = 0;
    }
    root.style.setProperty("--lm-x", x.toFixed(4));
    root.style.setProperty("--lm-y", y.toFixed(4));
    if (!done) raf = requestAnimationFrame(tick);
  };

  const target = (nx: number, ny: number) => {
    if (!active) return;
    toX = nx;
    toY = ny;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const leave = () => {
    box = null;
    target(0, 0);
  };

  const invalidate = () => {
    box = null;
  };

  const move = (e: PointerEvent) => {
    if (!active || e.pointerType !== "mouse" || e.buttons !== 0) return;
    box ??= root.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) return;
    target(
      limits((2 * (e.clientX - box.left)) / box.width - 1),
      limits((2 * (e.clientY - box.top)) / box.height - 1)
    );
  };

  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          inView = Boolean(entry?.isIntersecting);
          update();
        })
      : null;
  io?.observe(root);

  const ro = "ResizeObserver" in window ? new ResizeObserver(invalidate) : null;
  ro?.observe(root);

  const overrides = new MutationObserver(update);
  overrides.observe(root, { attributes: true, attributeFilter: ["data-motion"] });

  root.addEventListener("pointermove", move, options);
  root.addEventListener("pointerleave", leave, options);
  root.addEventListener("pointercancel", leave, options);
  window.addEventListener("blur", leave, options);
  window.addEventListener("scroll", invalidate, { ...options, capture: true });
  window.addEventListener("resize", invalidate, options);
  document.addEventListener("visibilitychange", update, options);
  precision.addEventListener("change", update, options);
  reduced.addEventListener("change", update, options);

  update();

  return () => {
    disposed = true;
    active = false;
    events.abort();
    io?.disconnect();
    ro?.disconnect();
    overrides.disconnect();
    root.removeAttribute("data-lm-active");
    reset();
  };
}
