"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * The see-through register. Two sheets of engraved lines, one pink and one
 * green, are printed over each other. Where they agree the inks overprint into
 * dark, so the word only reads cleanly when the sheets line up.
 */

const VERTEX = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uDpr, uTime, uSpread, uMis, uPeriod, uFadeFrom, uFadeTo;
uniform vec3 uPointer;
uniform vec3 uGround, uPink, uGreen;
uniform sampler2D uMask;

float warp(vec2 q){
  return 11. * sin(q.x * .0058 + uTime * .22 + .9 * sin(q.y * .0052))
       + 5. * sin(q.x * .0135 - uTime * .16 + q.y * .0065);
}
float line(float phase, float duty, float aa){
  float d = abs(fract(phase) - .5) * 2.;
  return (1. - smoothstep(duty - aa, duty + aa, d)) * smoothstep(0., aa, duty);
}
float word(vec2 q){
  vec2 uv = q / uSize;
  if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) return 0.;
  return texture2D(uMask, uv).r;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  float aa = 1.5 / (uPeriod * uDpr);
  float fade = 1. - smoothstep(uFadeFrom, uFadeTo, p.y);
  float swell = .72 + .28 * sin(p.x * .0041 + p.y * .0088 + uTime * .1);

  float ta = word(p);
  float a = line((p.y + warp(p)) / uPeriod, mix(.17 * swell, .7, ta) * fade, aa);

  vec2 c = uSize * vec2(.5, .3);
  float turn = uMis * .0105 * uSpread;
  float s = sin(turn), k = cos(turn);
  vec2 q = c + mat2(k, s, -s, k) * (p - c) * (1. - uMis * .003) + vec2(-8.5, 5.) * uMis * uSpread;
  vec2 away = p - uPointer.xy;
  q += normalize(away + .001) * uPointer.z * exp(-dot(away, away) / 15000.);

  float tb = word(q);
  float b = line((q.y + warp(q)) / uPeriod + .5 * (1. - tb), mix(.17 * swell, .7, tb) * fade, aa);

  vec3 col = uGround * mix(vec3(1.), uPink, a) * mix(vec3(1.), uGreen, b);
  gl_FragColor = vec4(col, 1.);
}`;

type Props = {
  word: string;
  /** How far apart the sheets are. 0 is perfect register. */
  misregister: number;
  className?: string;
};

const GROUND = [0.894, 0.914, 0.933];
const PINK = [1, 0.18, 0.494];
const GREEN = [0, 0.627, 0.416];

export function SheetField({ word, misregister, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(misregister);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = misregister;
    wake.current();
  }, [misregister]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas) return;
    if (!gl) {
      canvas.dataset.failed = "";
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.dataset.failed = "";
      return;
    }
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      size: at("uSize"), dpr: at("uDpr"), time: at("uTime"), mis: at("uMis"), period: at("uPeriod"), spread: at("uSpread"),
      from: at("uFadeFrom"), to: at("uFadeTo"), pointer: at("uPointer"),
    };
    gl.uniform3fv(at("uGround"), GROUND);
    gl.uniform3fv(at("uPink"), PINK);
    gl.uniform3fv(at("uGreen"), GREEN);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

    const still = prefersReducedMotion();
    const mask = document.createElement("canvas");
    let width = 0;
    let height = 0;
    let visible = true;
    let frame = 0;
    let disposed = false;
    let mis = still ? target.current : target.current + 3.2;
    let time = 0;
    let last = 0;
    const pointer = { x: 0, y: 0, push: 0, aim: 0 };

    const drawMask = () => {
      const pen = mask.getContext("2d")!;
      mask.width = Math.max(1, Math.round(width / 2));
      mask.height = Math.max(1, Math.round(height / 2));
      pen.scale(0.5, 0.5);
      pen.fillStyle = "#000";
      pen.fillRect(0, 0, width, height);
      const family = getComputedStyle(canvas).fontFamily;
      const narrow = width < 640;
      // On a phone the word breaks in two so the letters stay large.
      const lines = narrow ? [word.slice(0, 2), word.slice(2)] : [word];
      const edge = narrow ? 18 : Math.max(24, width * 0.028);
      const top = narrow ? 26 : 56;
      const room = (height - top - (narrow ? 34 : 84)) / lines.length;
      pen.fillStyle = "#fff";
      pen.textBaseline = "alphabetic";
      const widest = (size: number) => {
        pen.font = `700 ${size}px ${family}`;
        return Math.max(...lines.map((l) => pen.measureText(l).width));
      };
      const cap = 0.72;
      const byWidth = (100 * (width - edge * 2)) / widest(100);
      const size = Math.min(byWidth, (room * (narrow ? 0.92 : 1)) / cap);
      pen.font = `700 ${size}px ${family}`;
      const spare = Math.max(0, room * lines.length - size * (cap + (lines.length - 1) * 0.86));
      lines.forEach((l, i) => pen.fillText(l, edge - size * 0.04, top + spare * 0.4 + size * cap + i * size * 0.86));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
    };

    const paint = () => {
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.mis, mis);
      gl.uniform3f(u.pointer, pointer.x, pointer.y, pointer.push);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      frame = 0;
      if (disposed || !visible) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      time += dt;
      mis += (target.current - mis) * (1 - Math.exp(-dt * 3.4));
      pointer.push += (pointer.aim - pointer.push) * (1 - Math.exp(-dt * 6));
      pointer.aim *= Math.exp(-dt * 1.1);
      paint();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (still) {
        mis = target.current;
        paint();
      } else if (!frame && visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    wake.current = start;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      if (!box.width || (box.width === width && box.height === height)) return;
      width = box.width;
      height = box.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.size, width, height);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform1f(u.period, width < 640 ? 6 : 8.5);
      gl.uniform1f(u.spread, width < 640 ? 0.62 : 1);
      gl.uniform1f(u.from, height - (width < 640 ? 44 : 130));
      gl.uniform1f(u.to, height - 6);
      drawMask();
      start();
    };

    const observer = new ResizeObserver(resize);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.aim = 13;
    };

    const family = getComputedStyle(canvas).fontFamily;
    document.fonts.load(`700 100px ${family}`, word).finally(() => {
      if (disposed) return;
      observer.observe(canvas);
      seen.observe(canvas);
      resize();
      canvas.dataset.ready = "";
    });
    if (!still) canvas.addEventListener("pointermove", move);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointermove", move);
    };
  }, [word]);

  return (
    <>
      <canvas ref={canvasRef} className={className} aria-hidden="true" />
      {/* Shown only when the canvas can't draw. */}
      <div
        className="field-fallback"
        data-text={word}
        style={{ "--apart": misregister } as React.CSSProperties}
        aria-hidden="true"
      />
    </>
  );
}
