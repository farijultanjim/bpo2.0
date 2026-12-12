"use client";

import { useEffect, useRef, useState } from "react";
import { Roll } from "./Roll";
import styles from "./warp-grid.module.css";

export type WarpItem = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  title: string;
  /** A short line under the title: what the work was. */
  meta?: string;
  summary?: string;
  metric?: string;
  href?: string;
};

type Props = {
  items: WarpItem[];
  /** How far the grid bends when the page moves fast, 0 (flat) to 1.5. */
  warp?: number;
  /** Each card's shape, width over height. */
  aspect?: number;
  className?: string;
  gridClassName?: string;
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* Each card is a plane cut into a grid, drawn where its placeholder sits in the page. While the page scrolls, every
   point is pushed out sideways from the centre line of the screen, by its distance from that line and by the square of
   its distance from the screen's vertical middle. So inner edges stay put and outer edges bend: a card near the bottom
   of the screen flares out at its bottom corners, one in the middle curves along its outer edge, one near the top
   flares out at its top corners. Either direction, the same way; at rest it's flat. */
const VERTEX = `#version 300 es
in vec2 a_uv;
uniform vec4 u_rect;   // the card's box in CSS pixels, on screen
uniform vec2 u_view;   // the canvas in CSS pixels
uniform float u_bend;  // 0 at rest, about 1 at a brisk scroll
uniform float u_grow;  // the card's reveal, 0 just arrived to 1 fully in
out vec2 v_uv;

void main() {
  vec2 size = u_rect.zw;
  vec2 mid = u_rect.xy + size * 0.5;
  float cx = u_view.x * 0.5;
  // The reveal: an arriving card is smaller and turned so its outer bottom corner sits lower; it grows and straightens
  // as it comes in. Both pivot on the card's inner bottom corner, so the inner and bottom edges barely move, the outer
  // and top edges do, and the turn swings the inner top corner away from the middle, opening the gap between columns.
  float g = u_grow * u_grow * (3.0 - 2.0 * u_grow);
  // A single column (a card most of the screen wide) has no inner side: it grows from its bottom middle, straight,
  // and from a gentler size, so one wide card doesn't read as a different layout.
  float solo = step(u_view.x * 0.7, size.x);
  float scale = mix(mix(0.71, 0.82, solo), 1.0, g);
  float side = mid.x < cx ? -1.0 : 1.0;
  float a = (1.0 - g) * 0.055 * side * (1.0 - solo);
  vec2 pivot = vec2(-side * 0.5 * (1.0 - solo), 0.5) * size;
  vec2 local = ((a_uv - 0.5) * size - pivot) * scale;
  local = pivot + vec2(local.x * cos(a) - local.y * sin(a), local.x * sin(a) + local.y * cos(a));
  vec2 p = mid + local;
  // The flare, over the whole screen while it scrolls.
  float yc = clamp((p.y - u_view.y * 0.5) / (u_view.y * 0.5), -1.4, 1.4);
  p.x = cx + (p.x - cx) * (1.0 + u_bend * 0.05 * yc * yc);
  vec2 clip = p / u_view * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  v_uv = a_uv;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_image;
uniform vec2 u_image_size;
uniform vec4 u_rect;
uniform float u_radius;
uniform float u_hover;
uniform float u_grow;
uniform vec2 u_view;
out vec4 color;

void main() {
  // Rounded corners, in pixels of the card.
  // The frame is drawn smaller while the card is arriving, so its corners are measured at that size.
  float g = u_grow * u_grow * (3.0 - 2.0 * u_grow);
  float solo = step(u_view.x * 0.7, u_rect.z);
  float scale = mix(mix(0.71, 0.82, solo), 1.0, g);
  vec2 size = u_rect.zw * scale;
  vec2 q = abs(v_uv - 0.5) * size - (size * 0.5 - u_radius);
  float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - u_radius;
  float alpha = 1.0 - smoothstep(-0.75, 0.75, dist);
  if (alpha <= 0.0) discard;
  // Cover the card; a hovered picture eases in a touch.
  float box = u_rect.z / u_rect.w;
  float pic = u_image_size.x / u_image_size.y;
  vec2 cover = pic > box ? vec2(box / pic, 1.0) : vec2(1.0, pic / box);
  // The frame is a mask over the picture: while it's small the picture inside is larger, and it settles back as the
  // frame grows, so the card opens onto the picture rather than shrinking it.
  vec2 uv = (v_uv - 0.5) * cover * scale * scale * (1.0 - 0.05 * u_hover) + 0.5;
  color = vec4(texture(u_image, uv).rgb * alpha, alpha);
}`;

type Card = {
  tex: WebGLTexture;
  w: number;
  h: number;
  ready: boolean;

  hover: number;
  target: number;
  grow: number;
  goal: number;
};

function whenIdle(callback: () => void) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback);
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 32);
  return () => window.clearTimeout(id);
}

const reducedMotion = () =>
  typeof window !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The line under the title: a short run of scrambled characters while the page scrolls, typed back out in full
 *  once it settles. */
function Scramble({ text, shown }: { text: string; shown: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current || reducedMotion()) {
      first.current = false;
      el.textContent = text;
      return;
    }
    const glyphs = "ABCDEFGHJKLMNOPRSTUVWXYZ0123456789+*#&/()";
    const noise = (n: number) =>
      Array.from(
        { length: n },
        () => glyphs[Math.floor(Math.random() * glyphs.length)],
      ).join("");
    const start = performance.now();
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 50) {
        last = now;
        if (!shown) {
          // Scrolling: a few flickering characters stand in for the line.
          el.textContent =
            text.slice(0, 2) +
            noise(Math.min(text.length - 2, 3 + Math.floor(Math.random() * 4)));
        } else {
          // Settled: the real line types in left to right behind a short run of noise.
          const done = clamp(
            Math.floor((now - start - 60) / 16),
            0,
            text.length,
          );
          el.textContent =
            text.slice(0, done) + noise(Math.min(4, text.length - done));
          if (done === text.length) return;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [shown, text]);
  return (
    <span aria-label={text} className="pointer-coarse:grid">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 hidden pointer-coarse:block">{text}</span>
      <span ref={ref} aria-hidden="true" className="col-start-1 row-start-1">
        {text}
      </span>
    </span>
  );
}

/**
 * A two-column grid of projects drawn in WebGL. Scroll and the cards' outer edges bend with the speed, flaring out
 * near the top and bottom of the screen, then it all settles flat when you stop. While the page moves the titles roll away and
 * the lines under them flicker; once it settles the titles roll back up letter by letter and the lines type in. A
 * hovered card shows an arrow before its title.
 */
export function WarpGrid({
  items,
  warp = 1,
  aspect = 3 / 2,
  className = "",
  gridClassName = "grid-cols-1 gap-x-[clamp(0.75rem,1.6vw,1.5rem)] gap-y-[clamp(2.5rem,7vw,6rem)] sm:grid-cols-2",
}: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [gl, setGl] = useState(true);
  const [nearGrid, setNearGrid] = useState(false);
  // Whether the page has settled: titles and lines show when it has, and give way to the scroll while it moves.
  const [settled, setSettled] = useState(true);
  const [touchCards, setTouchCards] = useState<ReadonlySet<number> | null>(null);
  const [touchScrolling, setTouchScrolling] = useState(false);
  const settings = useRef({ warp });
  useEffect(() => {
    settings.current = { warp };
  });

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const nativeScroll = matchMedia("(pointer: coarse) and (max-width: 639px)").matches &&
          CSS.supports("animation-timeline", "view()");
        if (nativeScroll || reducedMotion()) setGl(false);
        setNearGrid(true);
        watch.disconnect();
      }
    }, { rootMargin: "100% 0px" });
    watch.observe(list.current!);
    return () => watch.disconnect();
  }, []);

  // Touch captions also run when the stable mobile image uses native CSS.
  useEffect(() => {
    const grid = list.current;
    if (!nearGrid || !grid) return;
    const motion = matchMedia("(pointer: coarse) and (prefers-reduced-motion: no-preference)");
    const visible = new Set<number>();
    let timer: number | undefined;
    const observer = new IntersectionObserver(entries => {
      if (!motion.matches) return;
      for (const entry of entries) {
        const index = Number((entry.target as HTMLElement).dataset.projectIndex);
        if (entry.isIntersecting) visible.add(index);
        else visible.delete(index);
      }
      setTouchCards(new Set(visible));
    }, { rootMargin: "100px 0px" });
    const onScroll = () => {
      if (!visible.size) return;
      setTouchScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setTouchScrolling(false), 140);
    };
    const sync = () => {
      observer.disconnect();
      visible.clear();
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      setTouchCards(motion.matches ? new Set() : null);
      setTouchScrolling(false);
      if (motion.matches) {
        for (const card of grid.children) observer.observe(card);
        window.addEventListener("scroll", onScroll, { passive: true });
      }
    };
    sync();
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [nearGrid, items]);

  // Warm the desktop program during idle time after load, independently of scroll entry.
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    if (reducedMotion() || !matchMedia("(pointer: fine)").matches) return;
    const loaded = () => setWarm(true);
    if (document.readyState === "complete") return whenIdle(loaded);
    window.addEventListener("load", loaded, { once: true });
    return () => window.removeEventListener("load", loaded);
  }, []);
  const prepareGpu = warm || nearGrid;
  useEffect(() => {
    if (!prepareGpu || !gl) return;
    const initialize = () => {
      const touch = matchMedia("(pointer: coarse)").matches;
      const cv = canvas.current!;
      const ctx = cv.getContext("webgl2", {
        antialias: !touch,
        failIfMajorPerformanceCaveat: touch,
        alpha: true,
        premultipliedAlpha: true,
      });
      if (!ctx) {
        setGl(false);
        return;
      }
      const g = ctx;
      const onContextLost = () => setGl(false);
      cv.addEventListener("webglcontextlost", onContextLost);
      const parallel = g.getExtension("KHR_parallel_shader_compile");
      const shaders: WebGLShader[] = [];
      const shader = (type: number, src: string) => {
        const s = g.createShader(type)!;
        g.shaderSource(s, src);
        g.compileShader(s);
        shaders.push(s);
        return s;
      };
      const program = g.createProgram()!;
      g.attachShader(program, shader(g.VERTEX_SHADER, VERTEX));
      g.attachShader(program, shader(g.FRAGMENT_SHADER, FRAGMENT));
      g.linkProgram(program);
      let disposeRenderer: (() => void) | undefined;
      let cancelPoll = () => {};
      const finishLink = () => {
        if (parallel && !g.isContextLost() && !g.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
          cancelPoll = whenIdle(finishLink);
          return;
        }
        if (!g.getProgramParameter(program, g.LINK_STATUS)) { setGl(false); return; }
        disposeRenderer = startRenderer();
      };
      const startRenderer = () => {
        g.useProgram(program);
        const COLS = 24;
        const ROWS = 18;
        const pts: number[] = [];
        for (let j = 0; j < ROWS; j++)
          for (let i = 0; i < COLS; i++) {
            const [x0, x1, y0, y1] = [
              i / COLS,
              (i + 1) / COLS,
              j / ROWS,
              (j + 1) / ROWS,
            ];
            pts.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
          }
        const buffer = g.createBuffer();
        g.bindBuffer(g.ARRAY_BUFFER, buffer);
        g.bufferData(g.ARRAY_BUFFER, new Float32Array(pts), g.STATIC_DRAW);
        const at = g.getAttribLocation(program, "a_uv");
        g.enableVertexAttribArray(at);
        g.vertexAttribPointer(at, 2, g.FLOAT, false, 0, 0);
        const count = pts.length / 2;
        const u = Object.fromEntries(
          [
            "u_rect",
            "u_view",
            "u_bend",
            "u_image_size",
            "u_radius",
            "u_hover",
            "u_grow",
          ].map((n) => [n, g.getUniformLocation(program, n)]),
        );
        g.enable(g.BLEND);
        g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);

        const slots = [
          ...list.current!.querySelectorAll<HTMLElement>("[data-picture]"),
        ];
        const links = [
          ...list.current!.querySelectorAll<HTMLElement>("[data-card]"),
        ];
        // Pictures still loading when this unmounts (or React mounts it twice in development) must not land in
        // another mount's textures.
        let live = true;
        const cards: Card[] = slots.map(() => ({
          tex: g.createTexture()!, w: 1, h: 1, ready: false,
          hover: 0, target: 0, grow: -1, goal: 0,
        }));

        // A hovered card eases its picture in.
        const offs = links.map((el, i) => {
          const enter = () => {
            cards[i].target = 1;
            wake();
          };
          const leave = () => {
            cards[i].target = 0;
            wake();
          };
          el.addEventListener("pointerenter", enter);
          el.addEventListener("pointerleave", leave);
          el.addEventListener("focusin", enter);
          el.addEventListener("focusout", leave);
          return () => {
            el.removeEventListener("pointerenter", enter);
            el.removeEventListener("pointerleave", leave);
            el.removeEventListener("focusin", enter);
            el.removeEventListener("focusout", leave);
          };
        });

        // Each placeholder's box, measured on the page (not the screen) once, and again whenever the layout changes, so
        // no frame has to read layout.
        let boxes: { x: number; y: number; w: number; h: number }[] = [];
        let vw = 0;
        let vh = 0;
        let redraw = true;
        const measure = () => {
          const sy = window.scrollY;
          boxes = slots.map((el) => {
            const b = el.getBoundingClientRect();
            return { x: b.left, y: b.top + sy, w: b.width, h: b.height };
          });
          vw = window.innerWidth;
          vh = window.innerHeight;
          const dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.25 : 2);
          const width = Math.round(vw * dpr);
          const height = Math.round(vh * dpr);
          if (cv.width !== width) cv.width = width;
          if (cv.height !== height) cv.height = height;
          g.viewport(0, 0, cv.width, cv.height);
          redraw = true;
        };
        const ro = new ResizeObserver(() => {
          measure();
          wake();
        });
        ro.observe(list.current!);
        addEventListener("resize", measure);

        let lastY = window.scrollY;
        let drawnY = NaN;
        let speed = 0;
        let frame = 0;
        let calm = true;
        let calmSince = 0;
        let lastT = performance.now();
        let slowFrames = 0;
        // Runs only while the grid is on screen, and only while something moves: the page scrolling, the bend settling
        // or a hover easing. Scroll, the pointer, a picture arriving or a resize wakes it.
        const watched = list.current!;
        let running = false;
        let onScreen = false;
        const wake = () => {
          if (running || !onScreen) return;
          running = true;
          // A fresh clock, so the first frame after a rest doesn't jump.
          lastT = performance.now();
          frame = requestAnimationFrame(tick);
        };
        const watch = new IntersectionObserver(
          ([e]) => {
            onScreen = e.isIntersecting;
            if (!onScreen) {
              lastY = window.scrollY;
              speed = 0;
              slowFrames = 0;
              if (!calm) setSettled((calm = true));
              g.clear(g.COLOR_BUFFER_BIT);
              redraw = true;
            } else {
              measure();
              lastY = window.scrollY;
            }
            wake();
          },
          { rootMargin: "100px" },
        );
        watch.observe(watched);
        addEventListener("scroll", wake, { passive: true });

        const tick = (now: number) => {
          if (!onScreen) {
            running = false;
            return;
          }
          const y = window.scrollY;
          // Match the original 60 Hz bend at any refresh rate.
          const elapsed = Math.max(1, now - lastT) / 1000;
          const raw = clamp(Math.abs(y - lastY) / (2040 * elapsed), 0, 1.2);
          if (touch && y !== lastY) {
            slowFrames = elapsed > 0.05 ? slowFrames + 1 : 0;
            if (slowFrames >= 4) {
              setGl(false);
              return;
            }
          }
          lastY = y;
          speed += (raw - speed) * (1 - Math.pow(0.88, elapsed * 60));
          let moving = speed > 0.001;
          // The reveal's clock, also used by the hover.
          const dtr = Math.min(0.05, elapsed);
          lastT = now;
          // A hovered picture eases in slowly, about 0.8s to settle.
          const ease = 1 - Math.exp(-dtr * 5);
          for (const c of cards) {
            c.hover += (c.target - c.hover) * ease;
            if (Math.abs(c.target - c.hover) > 0.002) moving = true;
          }
          // The reveal. A card off the screen resets small; one on it aims for how far it has come in from the edge it
          // entered by (either, so it works scrolling up too) and never shrinks back while it stays on screen. It follows
          // that aim with a lag, so a fast scroll carries cards past before they finish growing and a slow one lets them.
          const follow = 1 - Math.exp(-dtr * 4.5);
          boxes.forEach((b, i) => {
            const c = cards[i];
            const top = b.y - y;
            const seen = top < vh && top + b.h > 0;
            const reach = clamp(Math.min(vh - top, top + b.h) / (vh * 0.55), 0, 1);
            if (!seen) {
              c.goal = 0;
              c.grow = 0;
              return;
            }
            // Cards already on screen when the page opens (even part cut off, as after a reload that restores the scroll)
            // start full size, without growing in.
            if (c.grow < 0) c.goal = c.grow = 1;
            // Once the page has settled, every card on screen finishes growing.
            c.goal = Math.max(c.goal, calm ? 1 : reach);
            c.grow += (c.goal - c.grow) * follow;
            if (Math.abs(c.goal - c.grow) > 0.002) moving = true;
          });
          // The text gives way once the page is clearly moving, and comes back once it has been calm for a moment.
          if (!touch) {
            if (speed > 0.12) {
              calmSince = 0;
              if (calm) setSettled((calm = false));
            } else if (!calm && speed < 0.08) {
              calmSince ||= performance.now();
              if (performance.now() - calmSince > 65 || !moving)
                setSettled((calm = true));
              else moving = true;
            }
          } else {
            calm = speed < 0.08;
          }
          if (moving || redraw || y !== drawnY) {
            redraw = false;
            drawnY = y;
            g.clearColor(0, 0, 0, 0);
            g.clear(g.COLOR_BUFFER_BIT);
            g.uniform2f(u.u_view, vw, vh);
            g.uniform1f(u.u_bend, speed * settings.current.warp);
            boxes.forEach((b, i) => {
              const top = b.y - y;
              if (top + b.h < -200 || top > vh + 200 || !cards[i].ready) return;
              const c = cards[i];
              g.bindTexture(g.TEXTURE_2D, c.tex);
              g.uniform4f(u.u_rect, b.x, top, b.w, b.h);
              g.uniform2f(u.u_image_size, c.w, c.h);
              g.uniform1f(u.u_hover, c.hover);
              g.uniform1f(u.u_grow, Math.max(0, c.grow));
              g.uniform1f(u.u_radius, Math.min(16, b.w * 0.03));
              g.drawArrays(g.TRIANGLES, 0, count);
              if (!slots[i].hasAttribute("data-warp-ready")) slots[i].dataset.warpReady = "";
            });
          }
          if (moving) frame = requestAnimationFrame(tick);
          else running = false;
        };
        // Decode the actual responsive DOM source. Upload one prepared bitmap per idle callback.
        const pending = new Map<number, ImageBitmap | HTMLImageElement>();
        let cancelUpload: (() => void) | undefined;
        const close = (image: ImageBitmap | HTMLImageElement) => {
          if ("close" in image) image.close();
        };
        const uploadNext = () => {
          cancelUpload = undefined;
          const job = pending.entries().next();
          if (job.done) return;
          const [i, image] = job.value;
          pending.delete(i);
          const card = cards[i];
          try {
            g.bindTexture(g.TEXTURE_2D, card.tex);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
            g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, image);
            card.w = "naturalWidth" in image ? image.naturalWidth : image.width;
            card.h = "naturalHeight" in image ? image.naturalHeight : image.height;
            card.ready = true;
            redraw = true;
            wake();
          } catch { setGl(false); }
          finally { close(image); }
          if (pending.size) cancelUpload = whenIdle(uploadNext);
        };
        const imageCleanup = slots.map((slot, i) => {
          const img = slot.querySelector("img")!;
          let current = "";
          const decode = async () => {
            const src = img.currentSrc;
            if (!src || !img.naturalWidth || current === src) return;
            current = src;
            try {
              await img.decode();
              if (!live || current !== src) return;
              const bitmap = typeof createImageBitmap === "function" ? await createImageBitmap(img) : img;
              if (!live || current !== src) { close(bitmap); return; }
              const old = pending.get(i);
              if (old) close(old);
              pending.set(i, bitmap);
              if (!cancelUpload) cancelUpload = whenIdle(uploadNext);
            } catch { if (live && current === src) current = ""; }
          };
          img.addEventListener("load", decode);
          if (img.complete) void decode();
          return () => img.removeEventListener("load", decode);
        });
        return () => {
          live = false;
          cancelUpload?.();
          imageCleanup.forEach(off => off());
          pending.forEach(close);
          cancelAnimationFrame(frame);
          watch.disconnect();
          ro.disconnect();
          removeEventListener("scroll", wake);
          removeEventListener("resize", measure);
          offs.forEach((off) => off());
          cards.forEach((c) => g.deleteTexture(c.tex));
          g.deleteBuffer(buffer);
          slots.forEach(el => delete el.dataset.warpReady);
        };
      };
      cancelPoll = whenIdle(finishLink);
      return () => {
        cv.removeEventListener("webglcontextlost", onContextLost);
        cancelPoll();
        disposeRenderer?.();
        g.deleteProgram(program);
        shaders.forEach(s => g.deleteShader(s));
      };
    };
    let release: (() => void) | undefined;
    const cancel = whenIdle(() => { release = initialize(); });
    return () => { cancel(); release?.(); };
  }, [items, gl, prepareGpu]);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 size-full ${gl && nearGrid ? "" : "hidden"}`}
      />
      <ul
        ref={list}
        className={`relative z-10 grid ${gridClassName}`}
      >
        {items.map((it, i) => {
          const animateCaption = nearGrid && (touchCards !== null || gl);
          const showCaption = touchCards === null ? settled : !(touchScrolling && touchCards.has(i));
          const body = (
            <>
              <div
                data-picture
                className={`relative w-full ${styles.picture} ${gl ? "" : styles.nativePicture}`}
                style={{ aspectRatio: aspect }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- any source; shown as is without WebGL */}
                <img
                  src={it.src}
                  srcSet={it.srcSet}
                  sizes={it.sizes}
                  alt={it.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full rounded-2xl object-cover transition-opacity duration-300"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <p className="relative min-w-0 text-[clamp(1.25rem,2vw,1.75rem)] leading-tight font-medium tracking-[-0.02em]">
                {/* The arrow slides in before the title on hover and pushes it across. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="absolute top-1/2 left-0 h-[0.8em] w-[0.8em] -translate-x-2 -translate-y-1/2 opacity-0 transition-[opacity,translate] duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  <path
                    d="M2 10h15M11 4l6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
                <span className="inline-block transition-transform duration-1100 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[1.15em] group-focus-visible:translate-x-[1.15em]">
                  {animateCaption ? <Roll text={it.title} shown={showCaption} /> : it.title}
                </span>
              </p>
              {it.metric && (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-foreground/15 bg-canvas/70 px-3 py-1 font-mono text-[11px] font-medium">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  {it.metric}
                </span>
              )}
              </div>
              {it.meta && (
                <p className="mt-1.5 text-[14px] leading-5 opacity-70">
                  {animateCaption ? <Scramble text={it.meta} shown={showCaption} /> : it.meta}
                </p>
              )}
              {it.summary && (
                <p data-project-summary className="mt-2.5 max-w-[55ch] text-sm leading-relaxed text-muted sm:text-base">{it.summary}</p>
              )}
            </>
          );
          return (
            <li key={it.src + i} data-project-index={i}>
              {it.href ? (
                <a
                  data-card
                  href={it.href}
                  className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                >
                  {body}
                </a>
              ) : (
                <div data-card className="group">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default WarpGrid;
