import React, { useEffect, useRef, useState } from 'react';
import './SideRays.css';

function hexToRgb(hex) {
  const clean = (hex || '#FFC46B').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const VERT_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_res;
  uniform vec2 u_origin;
  uniform vec2 u_mouse;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  uniform float u_intensity;
  uniform float u_spread;
  uniform float u_density;
  uniform float u_dust;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 origin = u_origin + (u_mouse - 0.5) * 0.08;
    vec2 delta = (v_uv - origin) * aspect;
    float dist = length(delta);
    float angle = atan(delta.y, delta.x);

    float rays1 = sin(angle * (u_density * 3.0) + u_time * 0.35 + noise(vec2(angle * 2.0, u_time * 0.15)) * 2.4);
    float rays2 = sin(angle * (u_density * 5.2) - u_time * 0.25 + 1.5);
    float beam = pow(max(0.0, rays1 * 0.55 + rays2 * 0.45), 2.2);

    float falloff = exp(-dist * (1.75 / max(u_spread, 0.4)));
    float glow = exp(-dist * (2.6 / max(u_spread, 0.4))) * 0.55;

    float dustField = noise(v_uv * 22.0 + vec2(u_time * 0.08, -u_time * 0.06));
    float dustSparkle = smoothstep(0.78, 0.98, dustField) * u_dust * falloff;

    vec3 col = mix(u_color1, u_color2, clamp(sin(angle * 2.0 + u_time * 0.2) * 0.5 + 0.5, 0.0, 1.0));
    float alpha = (beam * falloff * 0.45 + glow * 0.38 + dustSparkle * 0.55) * u_intensity * 0.32;
    gl_FragColor = vec4(col * alpha, clamp(alpha, 0.0, 0.9));
  }
`;

export default function SideRays({
  origin = 'top-right',
  rayColor1 = '#FFC46B',
  rayColor2 = '#96c8ff',
  speed = 2.5,
  intensity = 2,
  spread = 2,
  density = 5,
  dust = 0.4,
  followMouse = true,
  className = '',
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const visibleRef = useRef(true);
  const [fallback, setFallback] = useState(false);

  const originCoords =
    origin === 'top-left'
      ? [0.06, 0.96]
      : origin === 'bottom-left'
        ? [0.06, 0.04]
        : origin === 'bottom-right'
          ? [0.94, 0.04]
          : [0.94, 0.96];

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) {
      setFallback(true);
      return undefined;
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) {
      setFallback(true);
      return undefined;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return undefined;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'a_pos');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uOrigin = gl.getUniformLocation(prog, 'u_origin');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uColor1 = gl.getUniformLocation(prog, 'u_color1');
    const uColor2 = gl.getUniformLocation(prog, 'u_color2');
    const uIntensity = gl.getUniformLocation(prog, 'u_intensity');
    const uSpread = gl.getUniformLocation(prog, 'u_spread');
    const uDensity = gl.getUniformLocation(prog, 'u_density');
    const uDust = gl.getUniformLocation(prog, 'u_dust');

    const c1 = hexToRgb(rayColor1);
    const c2 = hexToRgb(rayColor2);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(wrap);
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      if (!followMouse || reducedMotion) return;
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseRef.current.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      mouseRef.current.ty = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };
    if (followMouse && !reducedMotion) {
      window.addEventListener('pointermove', onMouseMove, { passive: true });
    }

    let rafId = 0;
    const start = performance.now();

    const draw = (now) => {
      const t = ((now - start) / 1000) * (speed * 0.45);
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.06;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);

      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(uTime, reducedMotion ? 1.2 : t);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uOrigin, originCoords[0], originCoords[1]);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
      gl.uniform3f(uColor1, c1[0], c1[1], c1[2]);
      gl.uniform3f(uColor2, c2[0], c2[1], c2[2]);
      gl.uniform1f(uIntensity, intensity);
      gl.uniform1f(uSpread, spread);
      gl.uniform1f(uDensity, density);
      gl.uniform1f(uDust, dust);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const tick = (now) => {
      if (visibleRef.current && !reducedMotion) {
        draw(now);
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const isVis = entries.some((e) => e.isIntersecting);
              visibleRef.current = isVis;
              if (isVis && !reducedMotion && !rafId) {
                rafId = requestAnimationFrame(tick);
              }
            },
            { threshold: 0.01 }
          )
        : null;

    if (io) io.observe(wrap);

    if (reducedMotion) {
      draw(performance.now());
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMouseMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [origin, rayColor1, rayColor2, speed, intensity, spread, density, dust, followMouse]);

  const bgGradient =
    origin === 'top-left'
      ? `radial-gradient(circle at 8% 8%, ${rayColor1}33 0%, ${rayColor2}1a 38%, transparent 70%)`
      : `radial-gradient(circle at 92% 8%, ${rayColor1}33 0%, ${rayColor2}1a 38%, transparent 70%)`;

  return (
    <div ref={wrapRef} className={`side-rays-wrap ${className}`.trim()} aria-hidden="true">
      {fallback ? (
        <div className="side-rays-fallback" style={{ background: bgGradient }} />
      ) : (
        <canvas ref={canvasRef} className="side-rays-canvas" />
      )}
    </div>
  );
}
