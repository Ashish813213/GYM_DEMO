import { useRef, useEffect } from 'react';
import { animate } from 'animejs';
import { ChevronDown, Sparkles, Shield, Users } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'Premium Equipment', desc: 'State-of-the-art machines from Technogym, Life Fitness, and Hammer Strength.' },
  { icon: Users, title: 'Expert Coaching', desc: 'Certified trainers with 10+ years experience in strength, conditioning, and rehabilitation.' },
  { icon: Shield, title: 'Luxury Facility', desc: '15,000 sq ft of premium space with recovery zone, sauna, and nutrition bar.' },
];

export default function Hero() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollRef = useRef(null);
  const featureRefs = useRef([]);

  useEffect(() => {
    const elements = [titleRef.current, subtitleRef.current, descRef.current, ctaRef.current].filter(Boolean);
    if (elements.length) {
      animate(elements, {
        translateY: [40, 0],
        opacity: [0, 1],
        duration: 600,
        easing: 'easeOutExpo',
        delay: (el, i) => 100 + i * 80,
      });
    }

    if (scrollRef.current) {
      animate(scrollRef.current, {
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutExpo',
        delay: 800,
      });
    }

    featureRefs.current.forEach((el, i) => {
      if (el) {
        animate(el, {
          translateY: [30, 0],
          opacity: [0, 1],
          duration: 600,
          delay: 1000 + i * 150,
          easing: 'easeOutExpo',
        });
      }
    });

    if (scrollRef.current) {
      animate(scrollRef.current, {
        translateY: [0, 10],
        duration: 1500,
        easing: 'easeInOutSine',
        direction: 'alternate',
        loop: true,
      });
    }
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="image-frame absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
            alt="MAX PRO GYM interior"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)]/80 via-[var(--color-bg)]/40 to-[var(--color-bg)]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg)]/60 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-20">
        <div className="max-w-4xl">
          <p ref={subtitleRef} className="section-subheading" style={{ opacity: 0 }}>
            Premium Fitness Experience
          </p>
          
          <h1 ref={titleRef} className="section-heading mb-6" style={{ opacity: 0 }}>
            TRANSFORM<br/>YOUR BODY
          </h1>

          <p ref={descRef} className="section-body mb-10" style={{ opacity: 0 }}>
            World-class equipment, expert coaching, and a facility built for results. 
            Join 2,000+ members achieving their best physique.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4" style={{ opacity: 0 }}>
            <a href="#contact" className="btn-primary">
              <span>Start Your Transformation</span>
            </a>
            <a href="#features" className="btn-secondary">
              Explore Facilities
            </a>
          </div>

          <div ref={featureRefs.current[0]} className="grid grid-cols-3 gap-6 mt-16" style={{ opacity: 0 }}>
            {features.map((f, i) => (
              <div key={i} ref={(el) => { featureRefs.current[i] = el; }} className="flex items-start gap-4 text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                  <f.icon size={22} className="text-[var(--color-accent)]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-heading text-lg tracking-[0.02em] mb-1">{f.title}</h3>
                  <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-muted)]" style={{ opacity: 0 }}>
        <span className="text-xs tracking-[0.2em] uppercase">Scroll to explore</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}