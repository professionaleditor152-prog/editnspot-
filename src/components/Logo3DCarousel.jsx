import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

const MIN_BUFFER_WIDTH = 1000;

function getInitials(name) {
  return String(name || 'B')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

function createBrandBadgeBitmap(client, baseHeight, dpr) {
  const name = String(client?.name || 'Brand');
  const initials = getInitials(name);
  const scale = Math.max(2, dpr);

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');
  const fontSize = Math.round(baseHeight * 0.42);
  mCtx.font = `600 ${fontSize}px Inter, Poppins, system-ui, sans-serif`;
  const textWidth = Math.ceil(mCtx.measureText(name).width);

  const padX = Math.round(baseHeight * 0.34);
  const avatarSize = Math.round(baseHeight * 0.62);
  const gap = Math.round(baseHeight * 0.24);
  const width = Math.max(baseHeight * 2.2, padX * 2 + avatarSize + gap + textWidth);
  const height = baseHeight;

  const off = document.createElement('canvas');
  off.width = Math.round(width * scale);
  off.height = Math.round(height * scale);
  const ctx = off.getContext('2d');
  ctx.scale(scale, scale);

  const r = height / 2;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.strokeStyle = 'rgba(201, 162, 39, 0.42)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(1, 1, width - 2, height - 2, r);
  } else {
    ctx.rect(1, 1, width - 2, height - 2);
  }
  ctx.fill();
  ctx.stroke();

  const ax = padX + avatarSize / 2;
  const ay = height / 2;
  ctx.fillStyle = 'rgba(201, 162, 39, 0.18)';
  ctx.strokeStyle = 'rgba(232, 197, 71, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(ax, ay, avatarSize / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e8c547';
  ctx.font = `700 ${Math.round(avatarSize * 0.44)}px Inter, Poppins, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials, ax, ay + 0.5);

  ctx.fillStyle = '#f5f1e6';
  ctx.font = `600 ${fontSize}px Inter, Poppins, system-ui, sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, padX + avatarSize + gap, ay + 0.5);

  return { source: off, width, height };
}

function calculateMagnification(
  distanceFromCenter,
  screenCenter,
  avgScale,
  scaleConstant,
  piDivCenter,
  centerDivPi,
  minScale
) {
  if (Math.abs(distanceFromCenter) <= screenCenter) {
    const warpedX =
      avgScale * distanceFromCenter +
      scaleConstant * centerDivPi * Math.sin(distanceFromCenter * piDivCenter);
    const finalScale = avgScale + scaleConstant * Math.cos(distanceFromCenter * piDivCenter);
    return { warpedX, finalScale };
  }
  const sign = Math.sign(distanceFromCenter);
  const warpedX =
    sign * (avgScale * screenCenter) + minScale * (distanceFromCenter - sign * screenCenter);
  return { warpedX, finalScale: minScale };
}

export default function Logo3DCarousel({
  clients = [],
  itemHeight = 46,
  gap = 42,
  speed = 34,
  direction = 'left',
  maxBlur = 3.5,
  blurEnd = 58,
  pauseOnHover = true,
  easingResponsiveness = 4,
  enableDrag = true,
  minScale = 0.55,
  maxScale = 1.45,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const globalOffsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastDragXRef = useRef(0);

  const [containerWidth, setContainerWidth] = useState(0);
  const [bitmaps, setBitmaps] = useState([]);
  const [nearViewport, setNearViewport] = useState(false);

  const baseItemHeight = itemHeight / maxScale;
  const containerHeight = Math.round(itemHeight + 18);
  const canvasPaddingY = 6;
  const extendedCanvasHeight = containerHeight + canvasPaddingY * 2;

  const propsRef = useRef({
    gap,
    speed,
    direction,
    maxBlur,
    blurEnd,
    pauseOnHover,
    easingResponsiveness,
    minScale,
    maxScale,
  });
  propsRef.current = {
    gap,
    speed,
    direction,
    maxBlur,
    blurEnd,
    pauseOnHover,
    easingResponsiveness,
    minScale,
    maxScale,
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const w = entries[0]?.contentRect?.width;
            if (w > 0) setContainerWidth(w);
          })
        : null;
    if (ro) ro.observe(el);
    const onWinResize = () => {
      if (el) setContainerWidth(el.clientWidth);
    };
    window.addEventListener('resize', onWinResize);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onWinResize);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    let timer = 0;
    let idle = 0;
    const scheduleActivate = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idle = window.requestIdleCallback(() => setNearViewport(true), { timeout: 600 });
      } else {
        timer = window.setTimeout(() => setNearViewport(true), 200);
      }
    };
    if (typeof IntersectionObserver === 'undefined') {
      scheduleActivate();
      return () => {
        if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
        if (timer) window.clearTimeout(timer);
      };
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          scheduleActivate();
          io.disconnect();
        }
      },
      { rootMargin: '240px 0px' }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!nearViewport || !clients.length) {
      if (!clients.length) setBitmaps([]);
      return undefined;
    }

    let cancelled = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const loadClient = (client) =>
      new Promise((resolve) => {
        if (!client.logoUrl) {
          resolve(createBrandBadgeBitmap(client, baseItemHeight, dpr));
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const w =
            img.naturalHeight > 0
              ? (baseItemHeight / img.naturalHeight) * img.naturalWidth
              : baseItemHeight;
          const itemW = Math.max(baseItemHeight, w);
          const isSquareLogo = w <= baseItemHeight * 1.25;
          const scale = Math.max(2, dpr);
          const off = document.createElement('canvas');
          off.width = Math.max(2, Math.ceil(itemW * scale));
          off.height = Math.max(2, Math.ceil(baseItemHeight * scale));
          const octx = off.getContext('2d');
          octx.scale(scale, scale);

          if (isSquareLogo) {
            const radius = Math.min(itemW, baseItemHeight) / 2;
            octx.save();
            octx.beginPath();
            octx.arc(itemW / 2, baseItemHeight / 2, radius, 0, Math.PI * 2);
            octx.clip();
            octx.drawImage(img, 0, 0, itemW, baseItemHeight);
            octx.restore();
            octx.strokeStyle = 'rgba(201, 162, 39, 0.55)';
            octx.lineWidth = 1.2;
            octx.beginPath();
            octx.arc(itemW / 2, baseItemHeight / 2, radius - 0.5, 0, Math.PI * 2);
            octx.stroke();
          } else {
            octx.save();
            octx.beginPath();
            if (octx.roundRect) {
              octx.roundRect(0, 0, itemW, baseItemHeight, 8);
            } else {
              octx.rect(0, 0, itemW, baseItemHeight);
            }
            octx.clip();
            octx.fillStyle = '#ffffff';
            octx.fillRect(0, 0, itemW, baseItemHeight);
            octx.drawImage(img, 3, 2, itemW - 6, baseItemHeight - 4);
            octx.restore();
            octx.strokeStyle = 'rgba(201, 162, 39, 0.55)';
            octx.lineWidth = 1.2;
            octx.beginPath();
            if (octx.roundRect) {
              octx.roundRect(0.6, 0.6, itemW - 1.2, baseItemHeight - 1.2, 8);
            } else {
              octx.rect(0.6, 0.6, itemW - 1.2, baseItemHeight - 1.2);
            }
            octx.stroke();
          }

          resolve({
            source: off,
            width: itemW,
            height: baseItemHeight,
            circular: isSquareLogo,
          });
        };
        img.onerror = () => resolve(createBrandBadgeBitmap(client, baseItemHeight, dpr));
        img.src = client.logoUrl;
      });

    Promise.all(clients.map(loadClient)).then((resolved) => {
      if (!cancelled) setBitmaps(resolved);
    });

    return () => {
      cancelled = true;
    };
  }, [nearViewport, clients, baseItemHeight]);

  const { renderCount, widths } = useMemo(() => {
    if (!bitmaps.length) return { renderCount: 0, widths: [] };
    const wList = bitmaps.map((b) => b.width || baseItemHeight);
    const setWidth = wList.reduce((sum, w) => sum + w + gap, 0);
    const targetSpan = Math.max(containerWidth * 2.2, MIN_BUFFER_WIDTH);
    const setsNeeded = Math.max(2, Math.ceil(targetSpan / Math.max(setWidth, 1)));
    return { renderCount: setsNeeded * bitmaps.length, widths: wList };
  }, [bitmaps, baseItemHeight, gap, containerWidth]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || containerWidth <= 0 || !bitmaps.length || !renderCount) {
      return undefined;
    }

    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!ctx) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let lastTime = performance.now();
    let isVisible = false;
    let needsInitialPaint = true;
    let currentSpeed =
      propsRef.current.pauseOnHover && isHoveredRef.current ? 0 : propsRef.current.speed;

    const screenCenter = containerWidth / 2;
    const piDivCenter = Math.PI / Math.max(screenCenter, 1);
    const centerDivPi = screenCenter / Math.PI;

    const positions = new Float32Array(renderCount);
    let wrapLength = 0;
    let maxW = 0;
    for (let i = 0; i < renderCount; i++) {
      const texIdx = i % bitmaps.length;
      const w = widths[texIdx] || baseItemHeight;
      if (w > maxW) maxW = w;
      positions[i] = wrapLength;
      wrapLength += w + propsRef.current.gap;
    }
    const minXBound = -maxW * 2;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(containerWidth * dpr));
    canvas.height = Math.max(1, Math.floor(extendedCanvasHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;

    const renderFrame = (now) => {
      if ((!isVisible || document.hidden) && !reducedMotion) {
        animationFrameId = 0;
        return;
      }

      const p = propsRef.current;
      const scaleConstant = (p.maxScale - p.minScale) / 2;
      const avgScale = p.minScale + scaleConstant;
      const scaleRange = Math.max(p.maxScale - p.minScale, 0.001);
      const dirMultiplier = p.direction === 'right' ? -1 : 1;

      const delta = now - lastTime;
      lastTime = now;
      const dt = Math.min(delta / 1000, 0.05);

      let moved = needsInitialPaint || isDraggingRef.current;
      if (!reducedMotion) {
        const targetSpeed =
          (p.pauseOnHover && isHoveredRef.current) || isDraggingRef.current ? 0 : p.speed;
        const speedDiff = targetSpeed - currentSpeed;
        if (Math.abs(speedDiff) > 0.02) {
          currentSpeed += speedDiff * Math.min(1, p.easingResponsiveness * dt);
          moved = true;
        } else {
          currentSpeed = targetSpeed;
        }
        if (Math.abs(currentSpeed) > 0.01) {
          globalOffsetRef.current += currentSpeed * dt * dirMultiplier;
          moved = true;
        }
      }

      if (moved) {
        needsInitialPaint = false;
        const currentOffset = globalOffsetRef.current;
        ctx.clearRect(0, 0, containerWidth, extendedCanvasHeight);

        for (let i = 0; i < renderCount; i++) {
          const texIdx = i % bitmaps.length;
          const item = bitmaps[texIdx];
          const w = widths[texIdx] || baseItemHeight;
          const baseX = positions[i];
          let relativeX = (baseX - currentOffset - minXBound) % wrapLength;
          if (relativeX < 0) relativeX += wrapLength;

          const currentX = relativeX + minXBound;
          const unwarpedCenter = currentX + w / 2;
          const distanceFromCenter = unwarpedCenter - screenCenter;

          const { warpedX, finalScale } = calculateMagnification(
            distanceFromCenter,
            screenCenter,
            avgScale,
            scaleConstant,
            piDivCenter,
            centerDivPi,
            p.minScale
          );

          const dw = w * finalScale;
          const finalX = screenCenter + warpedX - w / 2;
          if (finalX + dw < -48 || finalX - dw > containerWidth + 48) {
            continue;
          }

          const dh = baseItemHeight * finalScale;
          const depthRatio = Math.max(0, Math.min(1, (finalScale - p.minScale) / scaleRange));
          ctx.globalAlpha = 0.42 + 0.58 * depthRatio;
          const dx = finalX + w / 2 - dw / 2;
          const dy = extendedCanvasHeight / 2 - dh / 2;
          ctx.drawImage(item.source, dx, dy, dw, dh);
        }
        ctx.globalAlpha = 1;
      }

      if (!reducedMotion && isVisible && !document.hidden) {
        animationFrameId = requestAnimationFrame(renderFrame);
      } else {
        animationFrameId = 0;
      }
    };

    const startLoop = () => {
      if (!animationFrameId && isVisible && !document.hidden) {
        lastTime = performance.now();
        if (!reducedMotion) {
          animationFrameId = requestAnimationFrame(renderFrame);
        } else {
          renderFrame(lastTime);
        }
      }
    };

    const onVisibility = () => {
      if (document.hidden && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      } else if (!document.hidden && isVisible) {
        startLoop();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible) {
                startLoop();
              } else if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = 0;
              }
            },
            { threshold: 0.01 }
          )
        : null;

    if (observer) observer.observe(container);
    document.addEventListener('visibilitychange', onVisibility);

    if (reducedMotion) {
      renderFrame(performance.now());
    }

    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [containerWidth, bitmaps, renderCount, widths, baseItemHeight, extendedCanvasHeight]);

  if (!clients.length) return null;

  const handlePointerDown = (e) => {
    if (!enableDrag) return;
    isDraggingRef.current = true;
    lastDragXRef.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e) => {
    if (!enableDrag || !isDraggingRef.current) return;
    const deltaX = e.clientX - lastDragXRef.current;
    lastDragXRef.current = e.clientX;
    globalOffsetRef.current -= deltaX;
  };

  const handlePointerUpOrCancel = (e) => {
    if (!enableDrag) return;
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <div
      ref={containerRef}
      className="ve-logo-3d-carousel"
      role="region"
      aria-label="Brands 3D logo carousel"
      onPointerEnter={() => {
        isHoveredRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      style={{
        height: containerHeight,
        cursor: enableDrag ? 'grab' : 'default',
      }}
    >
      <canvas
        ref={canvasRef}
        className="ve-logo-3d-canvas"
        style={{
          height: extendedCanvasHeight,
          top: -canvasPaddingY,
        }}
      />
    </div>
  );
}
