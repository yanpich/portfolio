import { useEffect, useRef } from "react";

const METEORS = [
  { top: "-8%", left: "8%", duration: "9s", delay: "-3s", thunder: false },
  { top: "-12%", left: "35%", duration: "11s", delay: "-9s", thunder: true },
  { top: "12%", left: "-10%", duration: "10s", delay: "-6s", thunder: false },
  { top: "28%", left: "4%", duration: "12s", delay: "-10s", thunder: false },
  { top: "-14%", left: "54%", duration: "10s", delay: "-2s", thunder: true },
  { top: "-6%", left: "78%", duration: "12s", delay: "-7s", thunder: false },
  { top: "8%", left: "18%", duration: "11s", delay: "-5s", thunder: false },
  { top: "-10%", left: "92%", duration: "13s", delay: "-11s", thunder: true },
  { top: "16%", left: "30%", duration: "10s", delay: "-9s", thunder: false },
  { top: "-5%", left: "65%", duration: "9s", delay: "-4s", thunder: false },
];

const PARTICLE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec3 aPosition;
layout(location = 2) in vec4 aRandom;
layout(location = 3) in vec3 aColor;
uniform mat3 uRotation;
uniform vec3 uOffset;
uniform float uSpread;
uniform float uTime;
uniform float uCamera;
uniform float uAspect;
uniform vec2 uView;
uniform float uRatio;
uniform float uSize;
uniform float uRandomness;
uniform float uGlow;
uniform float uTwinkle;
uniform float uTravel;
uniform float uReveal;
out vec2 vLocal;
out float vRadius;
out float vAlpha;
out float vHalo;
out float vSeed;
out vec3 vColor;

vec3 bob(vec4 r, float t) {
  return vec3(
    sin(t * r.z + 6.28 * r.w) * mix(0.1, 1.5, r.x),
    sin(t * r.y + 6.28 * r.x) * mix(0.1, 1.5, r.w),
    sin(t * r.w + 6.28 * r.y) * mix(0.1, 1.5, r.z)
  );
}

void main() {
  vec3 pos = aPosition * uSpread;
  pos.z *= 10.0;
  vec3 wobble = bob(aRandom, uTime);
  vec3 world = uRotation * pos + uOffset + wobble;
  float span = uSpread * 2.0 + 3.0;
  float k = mod(aRandom.w * span + uOffset.y + wobble.y + uTravel, span);
  world.y = k - span * 0.5;
  float edge = smoothstep(0.0, span * 0.12, k) * smoothstep(span, span * 0.88, k);

  vec3 view = world - vec3(0.0, 0.0, uCamera);
  float dist = length(view);
  float ahead = -view.z;
  if (ahead < 0.10 || ahead > 100.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  edge *= smoothstep(1.0, 4.0, ahead);
  vec2 ndc = vec2(view.x * 7.595754 / uAspect, view.y * 7.595754) / ahead;
  vec2 screen = (ndc * 0.5 + 0.5) * uView;

  float diameter = (uRandomness <= 0.0 ? uSize : uSize * (1.0 + uRandomness * (aRandom.x - 0.5)) / dist);
  float device = diameter * uRatio;
  float radius = max(diameter, 1.0 / uRatio) * 0.5;
  float coverage = min(1.0, device * device);
  float halo = uGlow > 0.0 ? radius * 2.5 + 2.0 : 0.0;
  float extent = radius + halo + 1.5;

  float twinkle = 1.0 - uTwinkle * 0.6 * (0.5 + 0.5 * sin(uTime * (6.0 + aRandom.y * 14.0) + aRandom.w * 40.0));
  float far = smoothstep(100.0, 90.0, ahead);
  float reveal = clamp(uReveal * 1.6 - aRandom.z * 0.6, 0.0, 1.0);

  vLocal = aCorner * extent;
  vRadius = radius;
  vHalo = halo;
  vSeed = aRandom.y;
  vAlpha = min(1.0, coverage * twinkle) * far * edge * reveal * reveal;
  vColor = aColor;
  gl_Position = vec4((screen + aCorner * extent) / uView * 2.0 - 1.0, 0.0, 1.0);
}`;

const PARTICLE_FS = `#version 300 es
precision highp float;
uniform float uGlow;
uniform float uRatio;
uniform float uTime;
uniform float uSoft;
uniform float uOpacity;
in vec2 vLocal;
in float vRadius;
in float vAlpha;
in float vHalo;
in float vSeed;
in vec3 vColor;
out vec4 outColor;

void main() {
  float soft = 0.7 / uRatio + vRadius * uSoft;
  float d = length(vLocal);
  float shape = 1.0 - smoothstep(vRadius - soft, vRadius + soft, d);
  float halo = vHalo > 0.0 ? exp(-d / (vHalo * 0.35)) * uGlow * 0.4 : 0.0;
  float alpha = clamp(shape + halo * (1.0 - shape), 0.0, 1.0) * vAlpha * uOpacity * (1.0 - uSoft);
  if (alpha < 0.002) discard;
  vec2 uv = vLocal / max(vRadius * 2.0, 0.0001) + 0.5;
  vec3 color = clamp(vColor + 0.2 * sin(uv.yxx + uTime + vSeed * 6.28), 0.0, 1.0);
  outColor = vec4(color * alpha, alpha);
}`;

function createPRNG(seed) {
  let t = seed >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    e = Math.imul(e ^ (e >>> 15), e | 1);
    e ^= e + Math.imul(e ^ (e >>> 7), e | 61);
    return ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  };
}

function compileProgram(gl, vsSrc, fsSrc) {
  const compile = (type, src) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(prog, i);
    if (info) uniforms[info.name.replace("[0]", "")] = gl.getUniformLocation(prog, info.name);
  }
  return { program: prog, uniforms };
}

function initFallback2D(canvas, pointer, prefersReduced) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const palette = [
    "rgba(255, 255, 255, 0.9)",
    "rgba(242, 242, 250, 0.78)",
    "rgba(249, 115, 22, 0.85)",
    "rgba(255, 166, 77, 0.82)",
  ];

  let rafId = 0;
  let width = 0;
  let height = 0;
  let stars = [];

  const init = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 768 ? 110 : 220;
    stars = Array.from({ length: count }, () => {
      const depth = 0.35 + Math.random() * 0.95;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: (Math.random() * 1.2 + 0.35) * depth,
        depth,
        vy: (-Math.random() * 0.16 - 0.04) * depth,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });
  };

  const render = (now) => {
    ctx.clearRect(0, 0, width, height);
    if (!prefersReduced) {
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;
    }
    const px = (pointer.x - 0.5) * 18;
    const py = (pointer.y - 0.5) * 18;

    for (const star of stars) {
      if (!prefersReduced) {
        star.y += star.vy;
        if (star.y < -6) star.y = height + 6;
      }
      const twinkle = 0.45 + 0.55 * Math.sin(now * 0.0014 + star.phase);
      ctx.globalAlpha = twinkle * 0.85;
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x - px * star.depth, star.y - py * star.depth, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!prefersReduced) rafId = requestAnimationFrame(render);
  };

  init();
  rafId = requestAnimationFrame(render);
  window.addEventListener("resize", init);
  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", init);
  };
}

export default function AmbientBackground() {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { targetX: 0.5, targetY: 0.35, x: 0.5, y: 0.35 };

    const handlePointerMove = (e) => {
      if (prefersReduced || window.innerWidth === 0 || window.innerHeight === 0) return;
      pointer.targetX = e.clientX / window.innerWidth;
      pointer.targetY = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });

    const progInfo = gl ? compileProgram(gl, PARTICLE_VS, PARTICLE_FS) : null;

    if (!gl || !progInfo) {
      const cleanup2D = initFallback2D(canvas, pointer, prefersReduced);
      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        cleanup2D();
      };
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const count = isMobile ? 280 : 660;
    const rand = createPRNG(1);

    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count * 4);
    const colors = new Float32Array(count * 3);
    const palette = [
      [1.0, 1.0, 1.0],
      [0.95, 0.95, 0.98],
      [0.98, 0.45, 0.09],
      [1.0, 0.65, 0.3],
    ];

    for (let i = 0; i < count; i++) {
      let x;
      let y;
      let z;
      let r2;
      do {
        x = rand() * 2 - 1;
        y = rand() * 2 - 1;
        z = rand() * 2 - 1;
        r2 = x * x + y * y + z * z;
      } while (r2 > 1 || r2 === 0);
      const s = Math.cbrt(rand());
      positions.set([x * s, y * s, z * s], i * 3);
      randoms.set([rand(), rand(), rand(), rand()], i * 4);
      colors.set(palette[Math.floor(rand() * palette.length)], i * 3);
    }

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const rndBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, rndBuf);
    gl.bufferData(gl.ARRAY_BUFFER, randoms, gl.STATIC_DRAW);

    const colBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
    gl.bufferData(gl.ARRAY_BUFFER, colors, gl.STATIC_DRAW);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const bindInstanced = (buf, loc, size) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      gl.vertexAttribDivisor(loc, 1);
    };
    bindInstanced(posBuf, 1, 3);
    bindInstanced(rndBuf, 2, 4);
    bindInstanced(colBuf, 3, 3);
    gl.bindVertexArray(null);

    let viewW = 1;
    let viewH = 1;
    let ratio = 1;
    let clock = 0;
    let travel = 0;
    let lastT = 0;
    let rafId = 0;
    let contextLost = false;

    const resize = () => {
      viewW = Math.max(1, window.innerWidth);
      viewH = Math.max(1, window.innerHeight);
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ratio = canvas.width / viewW;
    };

    const onContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
      canvas.style.display = "none";
    };
    const onContextRestored = () => {
      contextLost = false;
      canvas.style.display = "block";
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    window.addEventListener("resize", resize);
    resize();

    const render = (now) => {
      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
      if (document.hidden || contextLost) return;

      const dt = lastT ? Math.min(0.05, Math.max(0.0005, (now - lastT) / 1000)) : 1 / 60;
      lastT = now;

      if (!prefersReduced) {
        clock += dt * 0.01;
        travel += dt * 0.54;
        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        if (spotlightRef.current) {
          const sx = (pointer.x * 100).toFixed(2);
          const sy = (pointer.y * 100).toFixed(2);
          spotlightRef.current.style.background = `radial-gradient(560px circle at ${sx}% ${sy}%, rgba(234, 88, 12, 0.075), rgba(249, 115, 22, 0.025) 38%, transparent 72%)`;
        }
      }

      const offsetX = (pointer.x - 0.5) * -0.9;
      const offsetY = (pointer.y - 0.5) * 0.7;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const u = progInfo.uniforms;
      gl.useProgram(progInfo.program);
      gl.bindVertexArray(vao);
      gl.uniformMatrix3fv(u.uRotation, false, [1, 0, 0, 0, 1, 0, 0, 0, 1]);
      gl.uniform3f(u.uOffset, offsetX, offsetY, 0);
      gl.uniform1f(u.uSpread, 10.0);
      gl.uniform1f(u.uTime, clock);
      gl.uniform1f(u.uCamera, 20.0);
      gl.uniform1f(u.uAspect, viewW / viewH);
      gl.uniform2f(u.uView, viewW, viewH);
      gl.uniform1f(u.uRatio, ratio);
      gl.uniform1f(u.uSize, 40.0);
      gl.uniform1f(u.uRandomness, 2.0);
      gl.uniform1f(u.uGlow, 0.05);
      gl.uniform1f(u.uTwinkle, 0.25);
      gl.uniform1f(u.uTravel, travel);
      gl.uniform1f(u.uReveal, 1.0);
      gl.uniform1f(u.uSoft, 0.2);
      gl.uniform1f(u.uOpacity, 0.92);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
      gl.bindVertexArray(null);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      gl.deleteBuffer(quadBuf);
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(rndBuf);
      gl.deleteBuffer(colBuf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(progInfo.program);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#010104]">
      {/* Deep Obsidian + Focused Royal-Orange Base Gradient (nelkuadjo.vercel.app dark palette) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(at 12% 18%, rgba(234, 88, 12, 0.11), transparent 38%), radial-gradient(at 88% 48%, rgba(249, 115, 22, 0.08), transparent 34%), radial-gradient(390px at 18% 20%, rgba(234, 88, 12, 0.09), transparent 72%), radial-gradient(330px at 82% 80%, rgba(249, 115, 22, 0.07), transparent 72%), linear-gradient(180deg, #010104 0%, #020308 52%, #010103 100%)",
        }}
      />

      {/* Subtle Masked Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.022) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.022) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, #000 24%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, #000 24%, transparent 100%)",
        }}
      />

      {/* 3 GSAP-Style Drifting Royal-Orange Ambient Orbs */}
      <div
        className="animate-ambient-orb-1 absolute left-[-11%] top-[8%] aspect-square w-[clamp(250px,34vw,520px)] rounded-full opacity-35 blur-[96px] will-change-transform"
        style={{
          background: "radial-gradient(circle, rgba(234, 88, 12, 0.30), rgba(234, 88, 12, 0))",
        }}
      />
      <div
        className="animate-ambient-orb-2 absolute right-[-17%] top-[30%] aspect-square w-[clamp(250px,34vw,520px)] rounded-full opacity-30 blur-[96px] will-change-transform"
        style={{
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.24), rgba(249, 115, 22, 0))",
        }}
      />
      <div
        className="animate-ambient-orb-3 absolute bottom-[-23%] left-[30%] aspect-square w-[clamp(220px,28vw,420px)] rounded-full opacity-28 blur-[96px] will-change-transform"
        style={{
          background: "radial-gradient(circle, rgba(251, 146, 60, 0.20), rgba(251, 146, 60, 0))",
        }}
      />

      {/* Cursor-Following Royal-Orange Ambient Aura */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(560px circle at 50% 35%, rgba(234, 88, 12, 0.065), rgba(249, 115, 22, 0.02) 38%, transparent 72%)",
        }}
      />

      {/* WebGL2 3D Starfield & Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full block" />

      {/* 10 Diagonal Meteor & Thunder Streaks */}
      {METEORS.map((m, idx) => (
        <span
          key={idx}
          className={`meteor-streak ${m.thunder ? "meteor-thunder" : ""}`}
          style={{
            "--meteor-top": m.top,
            "--meteor-left": m.left,
            "--meteor-duration": m.duration,
            "--meteor-delay": m.delay,
          }}
        />
      ))}

      {/* Subtle Micro-Grain & Deep Obsidian Edge Vignette */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(#ffffff 0.7px, transparent 0.7px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 85% at 50% 48%, transparent 42%, rgba(0, 0, 2, 0.88) 100%)",
        }}
      />
    </div>
  );
}
