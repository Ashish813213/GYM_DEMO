import { useRef, useEffect } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { animateStaggerFade } from '../utils/animations';
import { MessageCircle, Users, Award, Sparkles } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Chen',
    role: 'Head Strength Coach',
    specialties: ['Powerlifting', 'Olympic Lifting', 'Athletic Performance'],
    certifications: ['CSCS', 'USAW Level 2', 'CF-L2'],
    experience: '12 years',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Movement & Mobility Specialist',
    specialties: ['Functional Movement', 'Injury Prevention', 'Yoga'],
    certifications: ['FMS', 'SFMA', 'RYT-500', 'DNS'],
    experience: '9 years',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
  {
    name: 'David Rodriguez',
    role: 'Body Composition Expert',
    specialties: ['Fat Loss', 'Muscle Building', 'Nutrition'],
    certifications: ['CPT', 'Pn2', 'ISSA Nutrition', 'NASM CES'],
    experience: '11 years',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  },
  {
    name: 'Emma Thompson',
    role: 'Group Fitness Director',
    specialties: ['HIIT', 'Spin', 'Functional Training'],
    certifications: ['ACSM EP-C', 'Les Mills', 'Schwinn Cycling', 'TRX'],
    experience: '8 years',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
  },
];

export default function Trainers() {
  const ref = useRef(null);
  const [refEl, isVisible] = useIntersectionObserver({ threshold: 0.2 });
  const cardsRef = useRef([]);

  useEffect(() => {
    if (isVisible) {
      animateStaggerFade(cardsRef.current.filter(Boolean), { delay: 100 });
    }
  }, [isVisible]);

  return (
    <section id="trainers" className="py-section" ref={refEl}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="section-subheading">Our Team</p>
          <h2 className="section-heading mb-6">
            Expert<br/>Coaches
          </h2>
          <p className="section-body mx-auto">
            Certified professionals with decades of combined experience. They don't just train — they educate, motivate, and hold you accountable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="card flex flex-col text-center"
              style={{ opacity: 0, transform: 'translateY(30px)' }}
            >
              <div className="image-frame aspect-square mb-6">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="font-heading text-xl tracking-[0.02em] mb-1">{trainer.name}</h3>
              <p className="text-[var(--color-accent)] text-sm font-medium tracking-[0.1em] uppercase mb-3">{trainer.role}</p>
              <p className="text-[var(--color-text-secondary)] text-sm mb-4">{trainer.experience} experience</p>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {trainer.specialties.map((s, j) => (
                  <span key={j} className="px-3 py-1 text-xs bg-[var(--color-surface)] border border-[var(--color-border)] rounded-full text-[var(--color-text-secondary)]">
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 text-[var(--color-text-muted)] text-xs">
                {trainer.certifications.map((c, j) => (
                  <span key={j}>{c}{j < trainer.certifications.length - 1 ? ' • ' : ''}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}