import { useRef, useEffect } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { animateFadeUp, animateStaggerFade } from '../utils/animations';
import { Dumbbell, Users, Heart, Zap } from 'lucide-react';

const features = [
  { icon: Dumbbell, title: 'Strength Training', desc: 'Olympic platforms, power racks, and a complete free weight section up to 200lbs dumbbells.' },
  { icon: Users, title: 'Group Classes', desc: '30+ weekly classes: HIIT, Yoga, Spin, Boxing, and functional training sessions.' },
  { icon: Heart, title: 'Recovery Zone', desc: 'Infrared sauna, cold plunge, compression therapy, and massage therapy rooms.' },
  { icon: Zap, title: 'Functional Area', desc: 'Turf track, sleds, battle ropes, rings, and premium functional training equipment.' },
];

export default function Features() {
  const ref = useRef(null);
  const [refEl, isVisible] = useIntersectionObserver({ threshold: 0.2 });
  const cardsRef = useRef([]);

  useEffect(() => {
    if (isVisible) {
      animateStaggerFade(cardsRef.current.filter(Boolean), { delay: 100 });
    }
  }, [isVisible]);

  return (
    <section id="features" className="py-section" ref={refEl}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <p className="section-subheading">Why MAX PRO</p>
          <h2 className="section-heading mb-6">
            Built for<br/>Results
          </h2>
          <p className="section-body mx-auto">
            Every detail engineered for performance. From the equipment selection to the airflow system, 
            we've created an environment where progress is inevitable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="card group"
              style={{ opacity: 0, transform: 'translateY(30px)' }}
            >
              <div className="w-14 h-14 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-bg)]">
                <f.icon size={26} className="text-[var(--color-accent)] group-hover:text-[var(--color-bg)] transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl tracking-[0.02em] mb-3">{f.title}</h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}