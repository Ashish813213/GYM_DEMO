import { useRef, useEffect, useState, useCallback } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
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
  const [refEl, isVisible] = useIntersectionObserver({ threshold: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef(null);

  const totalSlides = equipment.length;

  const goTo = useCallback((index) => {
    setCurrentIndex((prev) => {
      if (index < 0) return totalSlides - 1;
      if (index >= totalSlides) return 0;
      return index;
    });
  }, [totalSlides]);

  const goNext = useCallback(() => goTo(currentIndex + 1), [goTo, currentIndex]);
  const goPrev = useCallback(() => goTo(currentIndex - 1), [goTo, currentIndex]);

  useEffect(() => {
    if (!isVisible || isPaused) return;
    autoPlayRef.current = setInterval(goNext, 4000);
    return () => clearInterval(autoPlayRef.current);
  }, [isVisible, isPaused, goNext]);

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);

  const handleTouchEnd = (e) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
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

        <div
          className="relative max-w-[500px] mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {equipment.map((item, i) => (
                <div key={i} className="min-w-full">
                  <div className="card p-0 overflow-hidden h-full flex flex-col">
                    <div className="image-frame aspect-[4/3] relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/80 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <span className="text-[var(--color-accent)] text-xs font-medium tracking-[0.2em] uppercase">{item.category}</span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col items-center text-center">
                      <h3 className="font-heading text-lg tracking-[0.02em] mb-2">{item.name}</h3>
                      <p className="text-[var(--color-text-muted)] text-sm">Premium commercial-grade equipment for optimal performance and safety.</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={goPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
            aria-label="Previous equipment"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={goNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
            aria-label="Next equipment"
          >
            <ChevronRight size={20} />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {equipment.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? 'bg-[var(--color-accent)] w-6'
                    : 'bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}