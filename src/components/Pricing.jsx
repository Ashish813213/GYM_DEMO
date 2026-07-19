import { Check, Dumbbell, Users, Heart, Sparkles, Shield, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Essential',
    price: 89,
    period: '/month',
    description: 'Perfect for self-motivated lifters',
    features: [
      'Full gym access during staffed hours',
      'All cardio & strength equipment',
      'Locker room & shower access',
      'Free WiFi & charging stations',
      'Member app access',
    ],
    cta: 'Start Essential',
    popular: false,
  },
  {
    name: 'Pro',
    price: 149,
    period: '/month',
    description: 'Our most popular — coaching included',
    features: [
      'Everything in Essential',
      'Unlimited group classes',
      'Monthly 1-on-1 coaching session',
      'Custom program design',
      'Body composition scans (quarterly)',
      'Nutrition guidance',
      'Priority booking',
      'Guest passes (2/month)',
    ],
    cta: 'Start Pro',
    popular: true,
  },
  {
    name: 'Elite',
    price: 249,
    period: '/month',
    description: 'Complete performance package',
    features: [
      'Everything in Pro',
      'Unlimited 1-on-1 coaching',
      'Weekly check-ins & adjustments',
      'Custom nutrition programming',
      'Monthly body composition scans',
      'Recovery zone unlimited access',
      'Physical therapy consultation',
      'Unlimited guest passes',
      'Nutrition bar credit ($50/mo)',
    ],
    cta: 'Start Elite',
    popular: false,
  },
];

const planIcons = [Dumbbell, Users, Heart, Shield, Sparkles, Zap];

export default function Pricing() {
  return (
    <section id="pricing" className="py-section bg-[var(--color-surface)]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-center mb-16 md:mb-24">
          <p className="section-subheading">Membership</p>
          <h2 className="section-heading mb-6">
            Simple,<br/>Transparent<br/>Pricing
          </h2>
          <p className="section-body mx-auto">
            No hidden fees. No contracts. Cancel anytime. All plans include a 7-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative card flex flex-col ${plan.popular ? 'border-[var(--color-accent)] bg-[var(--color-card)]' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[var(--color-accent)] text-[var(--color-bg)] text-xs font-medium tracking-[0.15em] uppercase px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-heading text-xl tracking-[0.02em] mb-2">{plan.name}</h3>
                <p className="text-[var(--color-text-secondary)] text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-heading text-[clamp(40px,6vw,56px)] leading-[1]">$<span className="text-[var(--color-accent)]">{plan.price}</span></span>
                  <span className="text-[var(--color-text-secondary)] text-sm">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-[var(--color-text-secondary)] text-sm leading-relaxed">
                    <Check size={18} className="text-[var(--color-accent)] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-btn font-medium text-base tracking-[0.05em] transition-all duration-300 ${
                plan.popular
                  ? 'btn-primary'
                  : 'btn-secondary'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[var(--color-text-muted)] text-sm mb-6">
            All plans include a 7-day free trial. No contracts. Cancel anytime.
          </p>
          <a href="#contact" className="btn-secondary">
            View FAQ
          </a>
        </div>
      </div>
    </section>
  );
}