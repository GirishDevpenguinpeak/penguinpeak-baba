"use client";

import { useEffect, useRef, useState } from "react";

type Point = [number, number];
type WebData = { w: number; h: number; n: Point[]; e: [number, number][] };
type Node = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  fx: number;
  fy: number;
};
type Edge = { a: number; b: number; L: number };
type Pin = { i: number; x: number; y: number };

const INITIAL =
  "There is a pull at the right shoulder. Press and hold on the glowing point.";

export default function FasciaWeb() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pullRef = useRef<HTMLButtonElement | null>(null);
  const holdRef = useRef<HTMLButtonElement | null>(null);
  const [status, setStatus] = useState(INITIAL);

  useEffect(() => {
    const element = canvasRef.current;
    if (!element) return;
    const canvas: HTMLCanvasElement = element;

    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx: CanvasRenderingContext2D = context;

    const pullBtn = pullRef.current;
    const holdBtn = holdRef.current;

    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let size = 0;
    let dpr = 1;
    let ready = false;
    let pin: Pin | null = null;
    let drag = false;
    let hold = false;
    let progress = 0;
    let releasing = 0;
    let releaseFrom: { x: number; y: number } | null = null;
    let lastT = 0;
    let visible = true;
    let disposed = false;
    let raf = 0;
    let resizeTimer: number | undefined;
    let said = INITIAL;

    const mark = new Image();
    mark.src = "/assets/img/vitruvian.png";

    function say(text: string) {
      if (disposed || text === said) return;
      said = text;
      setStatus(text);
    }

    function setHoldButton(on: boolean) {
      holdBtn?.classList.toggle("is-on", on);
    }

    function draw(t: number) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const glow = ctx.createRadialGradient(
        size / 2,
        size / 2,
        size * 0.05,
        size / 2,
        size / 2,
        size * 0.5,
      );
      glow.addColorStop(0, "rgba(80,109,180,.28)");
      glow.addColorStop(1, "rgba(80,109,180,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.5, 0, Math.PI * 2);
      ctx.fill();

      if (mark.complete && mark.naturalWidth) {
        ctx.globalAlpha = 0.26;
        ctx.drawImage(mark, size * 0.06, size * 0.06, size * 0.88, size * 0.88);
        ctx.globalAlpha = 1;
      }

      ctx.lineCap = "round";

      for (let j = 0; j < edges.length; j++) {
        const edge = edges[j];
        const a = nodes[edge.a];
        const b = nodes[edge.b];
        const length = Math.hypot(b.x - a.x, b.y - a.y);
        const strain = Math.min(
          1,
          (Math.abs(length - edge.L) / edge.L) * 3.2,
        );

        ctx.strokeStyle =
          "rgba(" +
          Math.round(169 + 86 * strain) +
          "," +
          Math.round(188 + 50 * strain) +
          "," +
          Math.round(230 - 60 * strain) +
          "," +
          (0.42 + 0.5 * strain).toFixed(3) +
          ")";
        ctx.lineWidth = 0.8 + strain * 2.4;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      ctx.fillStyle = "rgba(255,255,255,.75)";
      for (let i = 0; i < nodes.length; i++) {
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pin) {
        const p = nodes[pin.i];
        const pulse = 0.5 + 0.5 * Math.sin(t / 380);

        ctx.fillStyle = "rgba(242,232,173," + (0.18 + 0.14 * pulse) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 0.05 + pulse * size * 0.008, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#f2e8ad";
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 0.012, 0, Math.PI * 2);
        ctx.fill();

        if (progress > 0 || hold) {
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(
            p.x,
            p.y,
            size * 0.062,
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * 2 * progress,
          );
          ctx.stroke();
        }
      }
    }

    function nearest(x: number, y: number) {
      let best = -1;
      let bestDistance = 1e9;

      nodes.forEach((node, index) => {
        const d = (node.x - x) * (node.x - x) + (node.y - y) * (node.y - y);
        if (d < bestDistance) {
          bestDistance = d;
          best = index;
        }
      });

      return { i: best, d: Math.sqrt(bestDistance) };
    }

    function preset() {
      const target = nearest(size * 0.66, size * 0.3);
      const node = nodes[target.i];
      pin = {
        i: target.i,
        x: node.rx + size * 0.07,
        y: node.ry - size * 0.06,
      };
      progress = 0;
      releasing = 0;
      say(
        "There is a pull at the right shoulder. Press and hold on the glowing point.",
      );
    }

    function build(data: WebData) {
      const pad = 0.06;
      const scale = 1 - 2 * pad;

      nodes = data.n.map(([x, y]) => {
        const nx = (pad + x * scale) * size;
        const ny = (pad + y * scale) * size;
        return { x: nx, y: ny, rx: nx, ry: ny, vx: 0, vy: 0, fx: 0, fy: 0 };
      });

      edges = data.e.map(([a, b]) => {
        const first = nodes[a];
        const second = nodes[b];
        return {
          a,
          b,
          L: Math.hypot(first.rx - second.rx, first.ry - second.ry),
        };
      });

      ready = true;
      preset();
    }

    function step(dt: number) {
      const edgeStiffness = 0.55;
      const anchorStiffness = 0.018;
      const damping = 0.84;
      const substeps = 3;

      for (let sub = 0; sub < substeps; sub++) {
        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          node.fx = (node.rx - node.x) * anchorStiffness;
          node.fy = (node.ry - node.y) * anchorStiffness;
        }

        for (let j = 0; j < edges.length; j++) {
          const edge = edges[j];
          const a = nodes[edge.a];
          const b = nodes[edge.b];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const length = Math.hypot(dx, dy) || 1;
          const force = ((length - edge.L) * edgeStiffness) / length;

          a.fx += dx * force;
          a.fy += dy * force;
          b.fx -= dx * force;
          b.fy -= dy * force;
        }

        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          node.vx = (node.vx + node.fx * 0.5) * damping;
          node.vy = (node.vy + node.fy * 0.5) * damping;
          node.x += node.vx;
          node.y += node.vy;
        }

        if (pin) {
          const p = nodes[pin.i];
          p.x = pin.x;
          p.y = pin.y;
          p.vx = 0;
          p.vy = 0;
        }
      }

      if (pin && !drag) {
        if (releasing > 0) {
          releasing = Math.min(1, releasing + dt / 2.6);
          const eased = 1 - Math.pow(1 - releasing, 3);
          const node = nodes[pin.i];
          const sway = Math.sin(releasing * Math.PI) * size * 0.018;

          pin.x = releaseFrom
            ? releaseFrom.x + (node.rx - releaseFrom.x) * eased + sway
            : node.rx;
          pin.y = releaseFrom
            ? releaseFrom.y + (node.ry - releaseFrom.y) * eased - sway * 0.6
            : node.ry;

          if (releasing >= 1) {
            pin = null;
            releasing = 0;
            progress = 0;
            say(
              "Unwound. The whole web found its length again. Pull anywhere to try another spot.",
            );
          }
        } else if (hold) {
          progress = Math.min(1, progress + dt / 3.2);
          say(
            progress < 0.45
              ? "Stay with it. Gentle, sustained pressure."
              : "Wait for it...",
          );

          if (progress >= 1) {
            releasing = 0.001;
            releaseFrom = { x: pin.x, y: pin.y };
            hold = false;
            setHoldButton(false);
            say("There it goes. Unwinding.");
          }
        } else if (progress > 0) {
          progress = Math.max(0, progress - dt / 1.5);
        }
      }
    }

    function loop(t: number) {
      const dt = Math.min(0.04, Math.max(0, (t - (lastT || t)) / 1000));
      lastT = t;

      if (ready && visible) {
        step(dt);
        draw(t);
      }

      raf = requestAnimationFrame(loop);
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const nextSize = Math.max(200, Math.round(rect.width));
      const oldSize = size;
      size = nextSize;
      canvas.width = size * dpr;
      canvas.height = size * dpr;

      if (ready) {
        requestAnimationFrame((t) => draw(t));
      }

      if (oldSize && nodes.length) {
        const ratio = size / oldSize;
        nodes.forEach((node) => {
          node.x *= ratio;
          node.y *= ratio;
          node.rx *= ratio;
          node.ry *= ratio;
        });
        edges.forEach((edge) => {
          edge.L *= ratio;
        });
        if (pin) {
          pin.x *= ratio;
          pin.y *= ratio;
        }
      }
    }

    function pointerPosition(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) * size) / rect.width,
        y: ((event.clientY - rect.top) * size) / rect.height,
      };
    }

    function onPointerDown(event: PointerEvent) {
      if (!ready) return;

      const point = pointerPosition(event);
      canvas.setPointerCapture(event.pointerId);

      if (
        pin &&
        !releasing &&
        Math.hypot(point.x - pin.x, point.y - pin.y) < size * 0.09
      ) {
        hold = true;
        setHoldButton(true);
        return;
      }

      const target = nearest(point.x, point.y);
      if (target.d > size * 0.12) return;

      pin = { i: target.i, x: point.x, y: point.y };
      progress = 0;
      releasing = 0;
      drag = true;
      canvas.classList.add("dragging");
      say("Pulling. Watch how far the drag travels.");
    }

    function onPointerMove(event: PointerEvent) {
      if (!drag || !pin) return;

      const point = pointerPosition(event);
      const node = nodes[pin.i];
      let dx = point.x - node.rx;
      let dy = point.y - node.ry;
      const magnitude = Math.hypot(dx, dy);
      const limit = size * 0.16;

      if (magnitude > limit) {
        dx *= limit / magnitude;
        dy *= limit / magnitude;
      }

      pin.x = node.rx + dx;
      pin.y = node.ry + dy;
    }

    function onPointerUp() {
      if (drag && pin) {
        drag = false;
        canvas.classList.remove("dragging");
        const node = nodes[pin.i];

        if (Math.hypot(pin.x - node.rx, pin.y - node.ry) < size * 0.02) {
          pin = null;
          say("Pull a little further, anywhere on the figure.");
        } else {
          say(
            "The pull is held there. Now press and hold on the glowing point.",
          );
        }
      }

      if (hold) {
        hold = false;
        setHoldButton(false);
        if (pin && !releasing) {
          say("Too soon. Press and hold a little longer.");
        }
      }
    }

    const spots: Point[] = [
      [0.25, 0.33],
      [0.5, 0.2],
      [0.42, 0.8],
      [0.62, 0.62],
      [0.66, 0.3],
    ];
    let spotIndex = 0;

    function onPull() {
      if (!ready) return;

      const spot = spots[spotIndex++ % spots.length];
      const target = nearest(size * spot[0], size * spot[1]);
      const node = nodes[target.i];
      const angle = Math.atan2(node.ry - size / 2, node.rx - size / 2);

      pin = {
        i: target.i,
        x: node.rx + Math.cos(angle) * size * 0.09,
        y: node.ry + Math.sin(angle) * size * 0.09,
      };
      progress = 0;
      releasing = 0;
      say("A new pull. Now press and hold to let it go.");
    }

    function onHoldStart(event: Event) {
      const keyboard = event as KeyboardEvent;

      if (
        event.type === "keydown" &&
        !(keyboard.key === " " || keyboard.key === "Enter")
      ) {
        return;
      }
      if (keyboard.repeat) return;

      event.preventDefault();

      if (pin && !releasing) {
        hold = true;
        setHoldButton(true);
      } else {
        say("Make a pull first, then hold.");
      }
    }

    function onHoldEnd(event: Event) {
      const keyboard = event as KeyboardEvent;

      if (
        event.type === "keyup" &&
        !(keyboard.key === " " || keyboard.key === "Enter")
      ) {
        return;
      }

      if (hold) {
        hold = false;
        setHoldButton(false);
        if (pin && !releasing) {
          say("Too soon. Press and hold a little longer.");
        }
      }
    }

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeCanvas, 120);
    };

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
        },
        { rootMargin: "100px" },
      );
      observer.observe(canvas);
    }

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    pullBtn?.addEventListener("click", onPull);

    holdBtn?.addEventListener("pointerdown", onHoldStart);
    holdBtn?.addEventListener("keydown", onHoldStart);
    ["pointerup", "pointerleave", "pointercancel", "keyup"].forEach((event) => {
      holdBtn?.addEventListener(event, onHoldEnd);
    });

    const preventDefault = (event: Event) => event.preventDefault();
    holdBtn?.addEventListener("click", preventDefault);
    holdBtn?.addEventListener("contextmenu", preventDefault);

    window.addEventListener("resize", onResize);

    resizeCanvas();
    raf = requestAnimationFrame(loop);

    fetch("/assets/js/web.json")
      .then((response) => response.json())
      .then((data: WebData) => {
        if (!disposed) build(data);
      })
      .catch(() => say(""));

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();

      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);

      pullBtn?.removeEventListener("click", onPull);
      holdBtn?.removeEventListener("pointerdown", onHoldStart);
      holdBtn?.removeEventListener("keydown", onHoldStart);
      ["pointerup", "pointerleave", "pointercancel", "keyup"].forEach(
        (event) => {
          holdBtn?.removeEventListener(event, onHoldEnd);
        },
      );
      holdBtn?.removeEventListener("click", preventDefault);
      holdBtn?.removeEventListener("contextmenu", preventDefault);
    };
  }, []);

  return (
    <div className="web-stage">
      <canvas
        ref={canvasRef}
        id="webCanvas"
        role="img"
        aria-label="The Vitruvian figure from the Wholistic Physical Therapy logo covered in a web of connective lines. Pulling one point drags the whole web; holding on it lets the web relax."
        width={412}
        height={412}
      />

      <p className="web-status" id="webStatus" aria-live="polite">
        {status}
      </p>

      <div className="web-keys">
        <button ref={pullRef} className="chip" id="webPull" type="button">
          Make a pull
        </button>
        <button ref={holdRef} className="chip chip-hold" id="webHold" type="button">
          Press and hold here
        </button>
      </div>
    </div>
  );
}
