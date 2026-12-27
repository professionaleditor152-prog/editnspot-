import React, { useEffect, useRef, useState } from 'react';
import { useInRouterContext, useNavigate } from 'react-router-dom';
import './ArrowFillButton.css';

function ArrowRightIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function ArrowFillButton({
  btnText = 'Portfolio',
  href = '/portfolio',
  newTab = false,
  onClick,
  bgColor = '#14120c',
  textColor = '#f5f1e6',
  fillBgColor = '#e8c547',
  fillTextColor = '#0a0a0a',
  hoverFillBgColor = '#e8c547',
  hoverFillTextColor = '#0a0a0a',
  arrowColor = '#0a0a0a',
  hoverArrowColor = '#0a0a0a',
  animationDuration = 450,
  fillOnHover = true,
  className = '',
  style = {},
}) {
  const [isCompactLayout, setIsCompactLayout] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const releaseTimeoutRef = useRef(null);
  const inRouter = useInRouterContext();
  const navigate = useNavigate();

  const handleLinkClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || newTab) return;
    if (inRouter && typeof href === 'string' && href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 1279px)');
    const sync = (e) => {
      const matches = 'matches' in e ? e.matches : false;
      setIsCompactLayout(matches);
      if (!matches) setIsPressed(false);
    };
    sync(mq);
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (releaseTimeoutRef.current) clearTimeout(releaseTimeoutRef.current);
    };
  }, []);

  const clearPressedState = () => {
    if (releaseTimeoutRef.current) clearTimeout(releaseTimeoutRef.current);
    releaseTimeoutRef.current = setTimeout(() => {
      setIsPressed(false);
      releaseTimeoutRef.current = null;
    }, animationDuration);
  };

  return (
    <a
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      onClick={handleLinkClick}
      data-pressed={isPressed ? 'true' : 'false'}
      data-fill-disabled={fillOnHover ? 'false' : 'true'}
      onPointerDown={(e) => {
        if (!isCompactLayout || e.pointerType === 'mouse') return;
        if (releaseTimeoutRef.current) {
          clearTimeout(releaseTimeoutRef.current);
          releaseTimeoutRef.current = null;
        }
        setIsPressed(true);
      }}
      onPointerUp={(e) => {
        if (!isCompactLayout || e.pointerType === 'mouse') return;
        clearPressedState();
      }}
      onPointerCancel={(e) => {
        if (!isCompactLayout || e.pointerType === 'mouse') return;
        clearPressedState();
      }}
      className={`ve-afb ${className}`.trim()}
      style={{
        '--btn-bg': bgColor,
        '--btn-text': textColor,
        '--btn-fill-bg': fillBgColor,
        '--btn-fill-text': fillTextColor,
        '--btn-fill-bg-hover': hoverFillBgColor,
        '--btn-fill-text-hover': hoverFillTextColor,
        '--btn-arrow': arrowColor || fillTextColor,
        '--btn-arrow-hover': hoverArrowColor || hoverFillTextColor,
        '--btn-duration': `${animationDuration}ms`,
        ...style,
      }}
    >
      <span className="ve-afb__label">{btnText}</span>
      <div className="ve-afb__circle" aria-hidden="true" />
      <div className="ve-afb__mask" aria-hidden="true">
        <span className="ve-afb__mask-label">{btnText}</span>
      </div>
      <span className="ve-afb__icon" aria-hidden="true">
        <ArrowRightIcon className="ve-afb__icon-svg ve-afb__icon-svg--enter" />
        <ArrowRightIcon className="ve-afb__icon-svg ve-afb__icon-svg--exit" />
      </span>
    </a>
  );
}
