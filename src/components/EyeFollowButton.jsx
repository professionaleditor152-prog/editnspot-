import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInRouterContext, useNavigate } from 'react-router-dom';
import './EyeFollowButton.css';

export default function EyeFollowButton({
  text = 'Get in touch',
  href,
  external = false,
  onClick,
  eyeCount = 'two',
  eyeSize = 36,
  pupilSize: rawPupilSize = 11,
  eyeGap = 4,
  range = 90,
  blinking = true,
  blinkInterval = 2600,
  buttonColor = '#14120c',
  textColor = '#f5f1e6',
  eyeColor = '#f5f1e6',
  pupilColor = '#0a0a0a',
  className = '',
  style = {},
}) {
  const containerRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const centerPupilRef = useRef(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const inRouter = useInRouterContext();
  const navigate = useNavigate();

  const pupilSize = useMemo(() => Math.min(rawPupilSize, eyeSize * 0.8), [rawPupilSize, eyeSize]);
  const maxDistance = useMemo(
    () => ((eyeSize - pupilSize) / 2) * (range / 100),
    [eyeSize, pupilSize, range]
  );

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !blinking) return undefined;

    let timeoutId = 0;
    const intervalId = setInterval(() => {
      setIsBlinking(true);
      timeoutId = setTimeout(() => setIsBlinking(false), 180);
    }, blinkInterval);

    return () => {
      clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [blinking, blinkInterval]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const target = { lx: 0, ly: 0, rx: 0, ry: 0, cx: 0, cy: 0 };
    const current = { lx: 0, ly: 0, rx: 0, ry: 0, cx: 0, cy: 0 };
    let rafId = 0;

    const computeOffset = (dx, dy) => {
      const dist = Math.hypot(dx, dy);
      if (dist === 0) return { x: 0, y: 0 };
      const clamped = Math.min(dist, maxDistance);
      const angle = Math.atan2(dy, dx);
      return { x: Math.cos(angle) * clamped, y: Math.sin(angle) * clamped };
    };

    const tick = () => {
      const ease = 0.22;
      current.lx += (target.lx - current.lx) * ease;
      current.ly += (target.ly - current.ly) * ease;
      current.rx += (target.rx - current.rx) * ease;
      current.ry += (target.ry - current.ry) * ease;
      current.cx += (target.cx - current.cx) * ease;
      current.cy += (target.cy - current.cy) * ease;

      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate3d(${current.lx.toFixed(2)}px, ${current.ly.toFixed(2)}px, 0)`;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate3d(${current.rx.toFixed(2)}px, ${current.ry.toFixed(2)}px, 0)`;
      }
      if (centerPupilRef.current) {
        centerPupilRef.current.style.transform = `translate3d(${current.cx.toFixed(2)}px, ${current.cy.toFixed(2)}px, 0)`;
      }

      const delta =
        Math.abs(target.lx - current.lx) +
        Math.abs(target.ly - current.ly) +
        Math.abs(target.rx - current.rx) +
        Math.abs(target.ry - current.ry) +
        Math.abs(target.cx - current.cx) +
        Math.abs(target.cy - current.cy);

      if (delta > 0.04) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      if (eyeCount === 'one') {
        const pos = computeOffset(mouseX, mouseY);
        target.cx = pos.x;
        target.cy = pos.y;
      } else {
        const left = computeOffset(mouseX + eyeGap / 2 + eyeSize / 2, mouseY);
        const right = computeOffset(mouseX - (eyeGap / 2 + eyeSize / 2), mouseY);
        target.lx = left.x;
        target.ly = left.y;
        target.rx = right.x;
        target.ry = right.y;
      }

      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, [eyeCount, eyeGap, eyeSize, maxDistance]);

  const eyesWidth = eyeCount === 'one' ? eyeSize : eyeSize * 2 + eyeGap;

  const renderEye = (pupilRef, key) => (
    <span
      key={key}
      className="eye-follow-btn__socket"
      style={{ width: eyeSize, height: eyeSize }}
    >
      <span
        className="eye-follow-btn__eye"
        style={{
          backgroundColor: eyeColor,
          transform: isBlinking ? 'scaleY(0.24)' : 'scaleY(1)',
        }}
      >
        <span
          ref={pupilRef}
          className="eye-follow-btn__pupil"
          style={{
            width: pupilSize,
            height: pupilSize,
            backgroundColor: pupilColor,
            opacity: isBlinking ? 0 : 1,
          }}
        />
      </span>
    </span>
  );

  const inner = (
    <>
      <span className="eye-follow-btn__text">{text}</span>
      <span
        ref={containerRef}
        className="eye-follow-btn__eyes"
        style={{ width: eyesWidth, height: eyeSize, gap: eyeCount === 'two' ? eyeGap : 0 }}
        aria-hidden="true"
      >
        {eyeCount === 'one'
          ? renderEye(centerPupilRef, 'center')
          : [renderEye(leftPupilRef, 'left'), renderEye(rightPupilRef, 'right')]}
      </span>
    </>
  );

  const mergedStyle = {
    backgroundColor: buttonColor,
    color: textColor,
    ...style,
  };

  if (href) {
    const handleLinkClick = (e) => {
      onClick?.(e);
      if (e.defaultPrevented || external) return;
      if (inRouter && typeof href === 'string' && href.startsWith('/')) {
        e.preventDefault();
        navigate(href);
      }
    };
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={handleLinkClick}
        className={`eye-follow-btn ${className}`.trim()}
        style={mergedStyle}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`eye-follow-btn ${className}`.trim()}
      style={mergedStyle}
    >
      {inner}
    </button>
  );
}
