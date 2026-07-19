import { useRef, useEffect, useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { animateFadeUp } from '../utils/animations';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, title: 'Visit Us', value: '1250 Fitness Blvd, Suite 100', sub: 'Los Angeles, CA 90028' },
  { icon: Phone, title: 'Call Us', value: '(310) 555-0199', sub: 'Mon-Fri: 5am-11pm, Sat-Sun: 7am-9pm' },
  { icon: Mail, title: 'Email Us', value: 'hello@maxprogym.com', sub: 'We respond within 2 hours' },
  { icon: Clock, title: 'Hours', value: 'Mon-Fri: 5:00 AM - 11:00 PM', sub: 'Sat-Sun: 7:00 AM - 9:00 PM' },
];

export default function Contact() {
  const ref = useRef(null);
  const [refEl, isVisible] = useIntersectionObserver({ threshold: 0.2 });
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    if (isVisible) {
      animateFadeUp([formRef.current], { delay: 200 });
    }
  }, [isVisible]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-section bg-[var(--color-surface)]" ref={refEl}>
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="section-subheading">Get Started</p>
          <h2 className="section-heading mb-6">
            Ready to<br/>Transform?
          </h2>
          <p className="section-body mx-auto">
            Book your free trial session. No pressure — just a tour, a workout, and a conversation about your goals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-16">
          <form ref={formRef} onSubmit={handleSubmit} className="card space-y-5" style={{ opacity: 0, transform: 'translateY(30px)' }}>
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="input-field"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="input-field"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              className="input-field"
              value={formData.phone || ''}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <textarea
              name="message"
              placeholder="Tell us about your fitness goals..."
              rows={4}
              className="input-field resize-none"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
            <button type="submit" className="btn-primary w-full">
              <span>Book Free Trial</span>
            </button>
          </form>

          <div>
            <div className="grid grid-cols-2 gap-6 mb-12">
              {contactInfo.map((item, i) => (
                <div key={i} className="card">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center mb-4">
                    <item.icon size={22} className="text-[var(--color-accent)]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-lg tracking-[0.02em] mb-2">{item.title}</h3>
                  <p className="text-[var(--color-text)] font-medium mb-1">{item.value}</p>
                  <p className="text-[var(--color-text-secondary)] text-sm">{item.sub}</p>
                </div>
              ))}
            </div>

            <div className="image-frame aspect-[16/9] rounded-card overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.5!2d-118.3!3d34.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTDozAnMDAuMCJOIDEyMcKwMTgnMDAuMCJX!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="MAX PRO GYM Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}