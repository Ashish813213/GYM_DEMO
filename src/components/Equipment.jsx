import { useRef, useEffect, useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { animateStaggerFade } from '../utils/animations';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const equipment = [
  { name: 'Technogym Skillmill', category: 'Cardio', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80' },
  { name: 'Hammer Strength ISO-Lateral', category: 'Strength', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80' },
  { name: 'Life Fitness Power Rack', category: 'Free Weights', image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80' },
  { name: 'Rogue Echo Bike', category: 'Conditioning', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80' },
  { name: 'Eleiko Olympic Platform', category: 'Olympic Lifting', image: 'https://images.unsplash.com/photo-1597347343908-2937e7dccae6?w=800&q=80' },
  { name: 'Keiser Functional Trainer', category: 'Functional', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80' },
];

export default function Equipment() {
  const ref = useRef(null);
  const [refEl, isVisible] = useIntersectionObserver({ threshold: 0.2 });
  const trackRef = useRef(null);
  const cardsRef = useRef([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);

  useEffect(() => {
    if (isVisible) {
      animateStaggerFade(cardsRef.current.filter(Boolean), { delay: 100 });
    }
  }, [isVisible]);

  const scrollTo = (index) => {
    if (trackRef.current) {
      const cardWidth = trackRef.current.children[0]?.offsetWidth || 300;
      const gap = 24;
      trackRef.current.scrollTo({
        left: index * (cardWidth + gap),
        behavior: 'smooth',
      });
      setCurrentIndex(index);
    }
  };

  const handleWheel = (e) => {
    if (trackRef.current) {
      e.preventDefault();
      trackRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <section id="equipment" className="py-section bg-[var(--color-surface)]" ref={refEl}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="section-subheading">Our Equipment</p>
          <h2 className="section-heading">
            World-Class<br/>Machinery
          </h2>
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-6 scrollbar-hide pb-4"
            onWheel={handleWheel}
            onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
            onTouchMove={(e) => {
              const diff = touchStart - e.touches[0].clientX;
              if (Math.abs(diff) > 50) {
                if (diff > 0 && currentIndex < equipment.length - 1) {
                  scrollTo(currentIndex + 1);
                } else if (diff < 0 && currentIndex > 0) {
                  scrollTo(currentIndex - 1);
                }
                setTouchStart(e.touches[0].clientX);
              }
            }}
          >
            {equipment.map((item, i) => (
              <div
                key={i}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="flex-shrink-0 w-[300px] md:w-[340px] lg:w-[380px]"
                style={{ opacity: 0, transform: 'translateY(30px)' }}
              >
                <div className="card p-0 overflow-hidden h-full flex flex-col">
                  <div className="image-frame aspect-[4/3] relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="text-[var(--color-accent)] text-xs font-medium tracking-[0.2em] uppercase">{item.category}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-heading text-lg tracking-[0.02em] mb-2">{item.name}</h3>
                    <p className="text-[var(--color-text-muted)] text-sm flex-1">Premium commercial-grade equipment for optimal performance and safety.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scrollTo(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Previous equipment"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => scrollTo(Math.min(equipment.length - 1, currentIndex + 1))}
            disabled={currentIndex === equipment.length - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Next equipment"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}