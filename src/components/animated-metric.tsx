"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const numeric = value.match(/^(\d+)(.*)$/);
  const target = numeric ? Number(numeric[1]) : 0;
  const suffix = numeric ? numeric[2] : "";
  const hasNumeric = Boolean(numeric);
  const [active, setActive] = useState(false);
  const [display, setDisplay] = useState(numeric ? 0 : null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      queueMicrotask(() => setActive(true));
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active || !hasNumeric) return;
    const duration = 900;
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, hasNumeric, target]);

  if (!numeric) return <span ref={ref}><strong>{value}</strong></span>;
  return <span ref={ref}><strong>{display}{suffix}</strong></span>;
}
