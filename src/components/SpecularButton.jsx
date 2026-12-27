import React, { useEffect, useRef } from 'react';
import { useInRouterContext, useNavigate } from 'react-router-dom';
import './SpecularButton.css';

export default function SpecularButton({
  children,
  as: Component,
  lineColor = '#ffffff',
  baseColor = 'rgba(255,255,255,0.24)',
  tint = '#ffffff',
  tintOpacity = 0.07,
  radius = 18,
  size = 'md',
  autoAnimate = false,
  href,
  target,
  rel,
  onClick,
  type = 'button',
  className = '',
  style = {},
  ...rest
}) {
  const btnRef = useRef(null);
  const canvasRef = useRef(null);
  const inRouter = useInRouterContext();
  const navigate = useNavigate();
  const stateRef = useRef({
    hovered: false,
    visible: true,
    mx: 0.5,
    my: 0.5,
  });

  useEffect(() => {
    const btn = btnRef.current;
    const canvas = canvasRef.current;
    if (!btn || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const drawFrame = (time) => {
      const rect = btn.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);

      let lx = stateRef.current.mx * w;
      let ly = stateRef.current.my * h;
      let strength = stateRef.current.hovered ? 1 : 0.35;

      if (autoAnimate && !stateRef.current.hovered && !reducedMotion) {
        const angle = (time / 1000) * 1.4;
        lx = w * (0.5 + 0.45 * Math.cos(angle));
        ly = h * (0.5 + 0.45 * Math.sin(angle));
        strength = 0.85;
      }

      const r = Math.min(radius * dpr, Math.min(w, h) / 2);
      const inset = Math.max(1, Math.round(1.2 * dpr));

      const grad = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(w, h) * 0.55);
      grad.addColorStop(0, lineColor);
      grad.addColorStop(0.35, lineColor);
      grad.addColorStop(1, 'transparent');

      ctx.save();
      ctx.globalAlpha = strength;
      ctx.strokeStyle = grad;
      ctx.lineWidth = Math.max(1.5, 1.8 * dpr);
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(inset, inset, w - inset * 2, h - inset * 2, r);
      } else {
        ctx.rect(inset, inset, w - inset * 2, h - inset * 2);
      }
      ctx.stroke();
      ctx.restore();
    };

    const tick = (now) => {
      drawFrame(now);
      if (!reducedMotion && stateRef.current.visible && (autoAnimate || stateRef.current.hovered)) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              stateRef.current.visible = entries.some((e) => e.isIntersecting);
              if (stateRef.current.visible) {
                drawFrame(performance.now());
                if (autoAnimate && !reducedMotion) startLoop();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    if (io) io.observe(btn);

    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const mx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const my = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      stateRef.current.mx = mx;
      stateRef.current.my = my;
      btn.style.setProperty('--spec-mx', `${(mx * 100).toFixed(1)}%`);
      btn.style.setProperty('--spec-my', `${(my * 100).toFixed(1)}%`);
      if (reducedMotion) {
        drawFrame(performance.now());
      } else {
        startLoop();
      }
    };

    const onEnter = () => {
      stateRef.current.hovered = true;
      if (!reducedMotion) startLoop();
    };

    const onLeave = () => {
      stateRef.current.hovered = false;
      drawFrame(performance.now());
    };

    btn.addEventListener('pointermove', onMove, { passive: true });
    btn.addEventListener('pointerenter', onEnter);
    btn.addEventListener('pointerleave', onLeave);

    drawFrame(performance.now());
    if (autoAnimate && !reducedMotion) startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerenter', onEnter);
      btn.removeEventListener('pointerleave', onLeave);
    };
  }, [lineColor, radius, autoAnimate]);

  const inlineVars = {
    '--spec-radius': `${radius}px`,
    '--spec-line': lineColor,
    '--spec-base': baseColor,
    '--spec-tint': tint,
    '--spec-tint-opacity': tintOpacity,
    ...style,
  };

  const classes = `specular-btn specular-btn--${size} ${className}`.trim();

  const content = (
    <>
      <span className="specular-btn__tint" aria-hidden="true" />
      <canvas ref={canvasRef} className="specular-btn__canvas" aria-hidden="true" />
      <span className="specular-btn__label">{children}</span>
    </>
  );

  if (Component && Component !== 'button' && Component !== 'a') {
    return (
      <Component
        ref={btnRef}
        onClick={onClick}
        className={classes}
        style={inlineVars}
        {...rest}
      >
        {content}
      </Component>
    );
  }

  if (href) {
    const handleLinkClick = (e) => {
      onClick?.(e);
      if (e.defaultPrevented || target === '_blank') return;
      if (inRouter && typeof href === 'string' && href.startsWith('/')) {
        e.preventDefault();
        navigate(href);
      }
    };
    return (
      <a
        ref={btnRef}
        href={href}
        target={target}
        rel={rel}
        onClick={handleLinkClick}
        className={classes}
        style={inlineVars}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      className={classes}
      style={inlineVars}
      {...rest}
    >
      {content}
    </button>
  );
}
