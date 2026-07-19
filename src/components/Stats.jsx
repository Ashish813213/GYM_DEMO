import { useRef, useEffect } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { animateCounter, animateStaggerFade } from '../utils/animations';

const stats = [
  { value: 2000, suffix: '+', label: 'Active Members', decimals: false },
  { value: 15000, suffix: '', label: 'Sq Ft Facility', decimals: false },
  { value: 4.9, suffix: '/5', label: 'Google Rating', decimals: true },
  { value: 50, suffix: '+', label: 'Expert Trainers', decimals: false },
];

export default function Stats() {
  const ref = useRef(null);
  const [refEl, isVisible] = useIntersectionObserver({ threshold: 0.3 });
  const counterRefs = useRef([]);

  useEffect(() => {
    if (isVisible) {
      counterRefs.current.forEach((el, i) => {
        if (el) {
          animateCounter(el, stats[i].value, {
            decimals: stats[i].decimals,
            duration: 1500,
            delay: i * 100,
          });
        }
      });
    }
  }, [isVisible]);

  return (
    <section className="py-section bg-[var(--color-surface)]" ref={refEl}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center" ref={(el) => { counterRefs.current[i] = el; }}>
              <div className="font-heading text-[clamp(48px,8vw,72px)] leading-[1] text-[var(--color-text)] mb-3">
                <span ref={(el) => { counterRefs.current[i] = el; }}>{stat.value.toLocaleString()}</span>
                <span className="text-[var(--color-accent)]">{stat.suffix}</span>
              </div>
              <p className="text-[var(--color-text-secondary)] text-sm font-medium tracking-[0.15em] uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}