import React, { useEffect, useRef, useState } from 'react';

interface SignalTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}

const GLYPHS = '01/·—';

export const SignalText: React.FC<SignalTextProps> = ({
  text,
  className = '',
  triggerOnHover = true,
}) => {
  const [display, setDisplay] = useState(text);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const lastRunRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const runScramble = () => {
    const motionOff = document.documentElement.getAttribute('data-motion') === 'off';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motionOff || reduced) {
      setDisplay(text);
      return;
    }

    const now = performance.now();
    if (now - lastRunRef.current < 1000) return;
    lastRunRef.current = now;

    cancelAnimationFrame(rafRef.current);
    const start = now;
    const duration = 550;
    let lastFrame = 0;

    const tick = (t: number) => {
      if (t - lastFrame > 32) {
        lastFrame = t;
        const progress = Math.min(1, (t - start) / duration);
        if (progress >= 1) {
          setDisplay(text);
          return;
        }
        const resolved = Math.floor(text.length * progress);
        const scrambled = [...text]
          .map((ch, i) =>
            ch === ' ' || i < resolved
              ? ch
              : GLYPHS[(i + Math.floor(t / 50)) % GLYPHS.length]
          )
          .join('');
        setDisplay(scrambled);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    setDisplay(text);
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runScramble();
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);

    const parent = triggerOnHover ? el.closest('a, button') : null;
    const onEnter = () => runScramble();
    if (parent) {
      parent.addEventListener('pointerenter', onEnter);
      parent.addEventListener('focusin', onEnter);
    }

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
      if (parent) {
        parent.removeEventListener('pointerenter', onEnter);
        parent.removeEventListener('focusin', onEnter);
      }
    };
  }, [text, triggerOnHover]);

  return (
    <span ref={wrapRef} className={`signal-text ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="signal-text-size">
        {text}
      </span>
      <span aria-hidden="true" className="signal-text-live">
        {display}
      </span>
    </span>
  );
};
