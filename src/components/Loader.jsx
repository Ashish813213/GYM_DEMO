import { useState, useEffect } from 'react';
import { Loader as LoaderIcon, Dumbbell } from 'lucide-react';

export default function LoaderScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const p = Math.min(elapsed / duration, 1);
      setProgress(p);
      
      if (p < 1) {
        requestAnimationFrame(animate);
      } else {
        setShowContent(true);
        setTimeout(() => onComplete?.(), 300);
      }
    };
    
    requestAnimationFrame(animate);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-[var(--color-bg)] flex items-center justify-center">
      <div className="text-center">
        <div className="loader-dumbbell inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] mb-8">
          <Dumbbell size={28} className="text-[var(--color-accent)]" strokeWidth={2} />
        </div>
        <p className="font-heading text-2xl tracking-[0.15em] uppercase text-[var(--color-text-secondary)] mb-6">
          MAX PRO GYM
        </p>
        <div className="w-64 h-1 bg-[var(--color-surface)] rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-300 ease-out-expo"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}