
import { useEffect, useRef, useState } from "react";
import { site } from "../data/site";

function AnimatedCounter({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  // Extract the number and preserve any suffix or prefix.
  const numericValue = Number(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9,.]/g, "");

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted || !Number.isFinite(numericValue)) return;

    const duration = 2000;
    const startTime = performance.now();

    let animationFrame: number;

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1,
      );

      // Ease-out effect for a smoother finish.
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * numericValue));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(numericValue);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [hasStarted, numericValue]);

  return (
    <div
      ref={counterRef}
      className="font-display text-3xl font-semibold text-navy md:text-4xl"
    >
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

function Stats() {
  return (
    <div className="border-y border-gold/30 bg-ivory">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4 md:px-8">
        {site.stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <AnimatedCounter value={String(stat.value)} />

            <div className="mt-1 text-xs uppercase tracking-wider text-navy/60">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stats;
