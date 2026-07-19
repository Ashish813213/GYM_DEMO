import { useState, useEffect, useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { animateCounter } from '../utils/animations';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const transformations = [
  { 
    name: 'Marcus R.', 
    period: '6 Months', 
    stats: [
      { value: 28, suffix: '+', label: 'Lbs Muscle' },
      { value: 12, suffix: '%', label: 'Body Fat' },
      { value: 6, suffix: '+', label: 'Strength PRs' },
    ],
    quote: '"The coaching made all the difference. Structured programming, weekly check-ins, and accountability — I\'ve never been this consistent."',
    beforeImg: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80',
    afterImg: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=80',
  },
  { 
    name: 'Sarah K.', 
    period: '4 Months',
    stats: [
      { value: 18, suffix: '+', label: 'Lbs Lost' },
      { value: 8, suffix: '%', label: 'Body Fat' },
      { value: 4, suffix: '+', label: 'Dress Sizes' },
    ],
    quote: '"I never thought I\'d enjoy lifting. The community here made it fun. The trainers actually care about your progress — not just your membership."',
    beforeImg: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400&q=80',
    afterImg: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
  },
  { 
    name: 'James T.', 
    period: '8 Months',
    stats: [
      { value: 35, suffix: '+', label: 'Lbs Muscle' },
      { value: 400, suffix: '+', label: 'Total Lbs' },
      { value: 3, suffix: '+', label: 'Competitions' },
    ],
    quote: '"From 145lbs to 180lbs competition ready. The programming, the facility, the team — everything is built for people who are serious about results."',
    beforeImg: 'https://images.unsplash.com/photo-1532338728416-2004d835621a?w=400&q=80',
    afterImg: 'https://images.unsplash.com/photo-1547985675-3f9b2b8e8d8a?w=400&q=80',
  },
];

export default function Transformations() {
  const ref = useRef(null);
  const [refEl, isVisible] = useIntersectionObserver({ threshold: 0.2 });
  const [current, setCurrent] = useState(0);
  const counterRefs = useRef({});
  const animated = useRef(false);

  const t = transformations[current];

  useEffect(() => {
    if (isVisible && !animated.current) {
      animated.current = true;
      
      t.stats.forEach((stat, i) => {
        const refKey = `${current}-${i}`;
        if (counterRefs.current[refKey]) {
          animateCounter(counterRefs.current[refKey], stat.value, {
            decimals: false,
            duration: 1200,
            delay: 300 + i * 100,
          });
        }
      });
    }
  }, [isVisible, current, t]);

  return (
    <section id="transformations" className="py-section" ref={refEl}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="section-subheading">Real Results</p>
          <h2 className="section-heading mb-6">
            Transformations<br/>That Speak
          </h2>
          <p className="section-body mx-auto">
            Real members. Real transformations. No shortcuts — just consistent work and expert guidance.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="image-frame aspect-[4/5] overflow-hidden">
                <img
                  src={t.afterImg}
                  alt={`${t.name} after transformation`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[var(--color-card)] border border-[var(--color-border)] rounded-card p-6 w-72">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center">
                    <Star size={20} className="text-[var(--color-accent)]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-heading text-lg tracking-[0.02em]">{t.name}</p>
                    <p className="text-[var(--color-text-secondary)] text-sm">{t.period}</p>
                  </div>
                </div>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">"{t.quote}"</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCurrent((c) => (c - 1 + transformations.length) % transformations.length)}
                  className="w-12 h-12 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300"
                  aria-label="Previous transformation"
                >
                  <ChevronLeft size={20} strokeWidth={2} />
                </button>
                <div className="flex-1">
                  <p className="section-subheading">Transformation {current + 1} of {transformations.length}</p>
                  <h3 className="section-heading text-[clamp(32px,5vw,48px)] mb-4">
                    {t.name}<br/><span className="text-[var(--color-accent)]">{t.period}</span>
                  </h3>
                </div>
                <button
                  onClick={() => setCurrent((c) => (c + 1) % transformations.length)}
                  className="w-12 h-12 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300"
                  aria-label="Next transformation"
                >
                  <ChevronRight size={20} strokeWidth={2} />
                </button>
              </div>

              <p className="text-[var(--color-text-secondary)] text-base leading-relaxed max-w-lg">"{t.quote}"</p>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[var(--color-border)]">
                {t.stats.map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="font-heading text-[clamp(36px,5vw,48px)] leading-[1] text-[var(--color-text)] mb-2">
                      <span ref={(el) => { counterRefs.current[`${current}-${i}`] = el; }}>{s.value}</span>
                      <span className="text-[var(--color-accent)]">{s.suffix}</span>
                    </div>
                    <p className="text-[var(--color-text-secondary)] text-sm tracking-[0.1em] uppercase">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-10">
          {transformations.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === current ? 'bg-[var(--color-accent)] w-8' : 'bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]'
              }`}
              aria-label={`View transformation ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}