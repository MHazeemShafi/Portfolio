import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export interface TargetCursorProps {
  targetSelector?: string;
  spinDuration?: number;
  hoverDuration?: number;
  size?: number;
  cornerSize?: number;
  thickness?: number;
  padding?: number;
  dotSize?: number;
  cursorColor?: string;
  cursorColorOnTarget?: string;
  blendMode?: React.CSSProperties['mixBlendMode'];
  parallaxOn?: boolean;
  matchRadius?: boolean;
  showLabel?: boolean;
  clickEffect?: boolean;
  hideDefaultCursor?: boolean;
}

const DEFAULT_SELECTOR = 'a, button, [role="button"], input, textarea, select, .cursor-target';

export function TargetCursor({
  targetSelector = DEFAULT_SELECTOR,
  spinDuration = 2,
  hoverDuration = 0.2,
  size = 36,
  cornerSize = 12,
  thickness = 3,
  padding = 6,
  dotSize = 4,
  cursorColor = '#ffffff',
  cursorColorOnTarget = '#ffffff',
  blendMode = 'difference',
  parallaxOn = true,
  matchRadius = true,
  showLabel = true,
  clickEffect = true,
  hideDefaultCursor = true,
}: TargetCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [isTargeting, setIsTargeting] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const activeTargetRef = useRef<HTMLElement | null>(null);
  const mouseRef = useRef({ x: -200, y: -200 });
  const spinTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const checkEnabled = () => {
      const isTouchOnly =
        window.matchMedia('(hover: none)').matches ||
        window.matchMedia('(pointer: coarse)').matches;
      const isMobileWidth = window.innerWidth < 768;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setEnabled(!isTouchOnly && !isMobileWidth && !prefersReducedMotion);
    };

    const onTouchStart = () => {
      setEnabled(false);
    };

    checkEnabled();
    window.addEventListener('resize', checkEnabled);
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });

    return () => {
      window.removeEventListener('resize', checkEnabled);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    const spinner = spinnerRef.current;
    const dot = dotRef.current;
    if (!cursor || !spinner || !dot) return;

    let styleEl: HTMLStyleElement | null = null;
    if (hideDefaultCursor) {
      styleEl = document.createElement('style');
      styleEl.setAttribute('data-target-cursor', 'true');
      styleEl.textContent = '* { cursor: none !important; }';
      document.head.appendChild(styleEl);
    }

    gsap.set([cursor, dot], { xPercent: -50, yPercent: -50 });
    gsap.set(cursor, { width: size, height: size, borderRadius: 0 });

    const startSpin = () => {
      spinTweenRef.current?.kill();
      spinTweenRef.current = gsap.to(spinner, {
        rotation: '+=360',
        duration: spinDuration,
        ease: 'none',
        repeat: -1,
      });
    };

    startSpin();

    const snapToTarget = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const targetW = rect.width + padding * 2;
      const targetH = rect.height + padding * 2;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      let parallaxX = 0;
      let parallaxY = 0;
      if (parallaxOn) {
        parallaxX = Math.max(-6, Math.min(6, ((mouseRef.current.x - cx) / Math.max(rect.width, 1)) * 8));
        parallaxY = Math.max(-6, Math.min(6, ((mouseRef.current.y - cy) / Math.max(rect.height, 1)) * 8));
      }

      const computedRadius = matchRadius
        ? parseFloat(getComputedStyle(el).borderRadius || '0') || 0
        : 0;

      gsap.to(cursor, {
        x: cx + parallaxX,
        y: cy + parallaxY,
        width: targetW,
        height: targetH,
        borderRadius: computedRadius > 0 ? Math.min(computedRadius + 2, 20) : 0,
        duration: hoverDuration,
        ease: 'power3.out',
        overwrite: true,
      });
    };

    const enterTarget = (el: HTMLElement) => {
      activeTargetRef.current = el;
      setIsTargeting(true);
      spinTweenRef.current?.kill();
      gsap.to(spinner, {
        rotation: 0,
        duration: hoverDuration,
        ease: 'power2.out',
        overwrite: true,
      });

      if (showLabel) {
        const customLabel = el.getAttribute('data-cursor-label');
        setLabel(customLabel || '');
      }
      snapToTarget(el);
    };

    const leaveTarget = () => {
      if (!activeTargetRef.current) return;
      activeTargetRef.current = null;
      setIsTargeting(false);
      setLabel('');

      gsap.to(cursor, {
        x: mouseRef.current.x,
        y: mouseRef.current.y,
        width: size,
        height: size,
        borderRadius: 0,
        duration: hoverDuration,
        ease: 'power3.out',
        overwrite: true,
      });
      startSpin();
    };

    const evaluatePoint = (clientX: number, clientY: number) => {
      mouseRef.current.x = clientX;
      mouseRef.current.y = clientY;
      setVisible(true);

      gsap.set(dot, { x: clientX, y: clientY });

      const hit = document.elementFromPoint(clientX, clientY) as HTMLElement | null;
      const target = hit?.closest(targetSelector) as HTMLElement | null;

      if (target && !target.hasAttribute('disabled')) {
        if (activeTargetRef.current !== target) {
          enterTarget(target);
        } else {
          snapToTarget(target);
        }
      } else {
        if (activeTargetRef.current) {
          leaveTarget();
        } else {
          gsap.to(cursor, {
            x: clientX,
            y: clientY,
            width: size,
            height: size,
            borderRadius: 0,
            duration: 0.12,
            ease: 'power2.out',
            overwrite: true,
          });
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      evaluatePoint(e.clientX, e.clientY);
    };

    const onScroll = () => {
      if (mouseRef.current.x < 0) return;
      const hit = document.elementFromPoint(mouseRef.current.x, mouseRef.current.y) as HTMLElement | null;
      const target = hit?.closest(targetSelector) as HTMLElement | null;
      if (target && !target.hasAttribute('disabled')) {
        if (activeTargetRef.current !== target) {
          enterTarget(target);
        } else {
          snapToTarget(target);
        }
      } else if (activeTargetRef.current) {
        leaveTarget();
      }
    };

    const onMouseDown = () => {
      if (!clickEffect) return;
      gsap.to(cursor, { scale: 0.86, duration: 0.1, ease: 'power2.out' });
      gsap.to(dot, { scale: 1.4, duration: 0.1, ease: 'power2.out' });
    };

    const onMouseUp = () => {
      if (!clickEffect) return;
      gsap.to(cursor, { scale: 1, duration: 0.2, ease: 'power2.out' });
      gsap.to(dot, { scale: 1, duration: 0.2, ease: 'power2.out' });
    };

    const onWindowLeave = () => {
      setVisible(false);
      leaveTarget();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onWindowLeave);
    window.addEventListener('blur', onWindowLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onWindowLeave);
      window.removeEventListener('blur', onWindowLeave);
      spinTweenRef.current?.kill();
      gsap.killTweensOf([cursor, spinner, dot]);
      if (styleEl && styleEl.parentNode) {
        styleEl.parentNode.removeChild(styleEl);
      }
    };
  }, [
    enabled,
    targetSelector,
    spinDuration,
    hoverDuration,
    size,
    padding,
    parallaxOn,
    matchRadius,
    showLabel,
    clickEffect,
    hideDefaultCursor,
  ]);

  if (!enabled) return null;

  const activeColor = isTargeting ? cursorColorOnTarget : cursorColor;

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ mixBlendMode: blendMode }}
      >
        <div ref={spinnerRef} className="relative w-full h-full">
          <span
            className="absolute top-0 left-0"
            style={{
              width: cornerSize,
              height: cornerSize,
              borderTop: `${thickness}px solid ${activeColor}`,
              borderLeft: `${thickness}px solid ${activeColor}`,
            }}
          />
          <span
            className="absolute top-0 right-0"
            style={{
              width: cornerSize,
              height: cornerSize,
              borderTop: `${thickness}px solid ${activeColor}`,
              borderRight: `${thickness}px solid ${activeColor}`,
            }}
          />
          <span
            className="absolute bottom-0 left-0"
            style={{
              width: cornerSize,
              height: cornerSize,
              borderBottom: `${thickness}px solid ${activeColor}`,
              borderLeft: `${thickness}px solid ${activeColor}`,
            }}
          />
          <span
            className="absolute bottom-0 right-0"
            style={{
              width: cornerSize,
              height: cornerSize,
              borderBottom: `${thickness}px solid ${activeColor}`,
              borderRight: `${thickness}px solid ${activeColor}`,
            }}
          />
        </div>

        {showLabel && label && (
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 bg-[#F3F1EB] text-[#080808]">
            {label}
          </div>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          width: dotSize,
          height: dotSize,
          backgroundColor: activeColor,
          mixBlendMode: blendMode,
        }}
      />
    </>
  );
}

export default TargetCursor;
