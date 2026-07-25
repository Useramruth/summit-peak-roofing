'use client';

import { motion } from 'framer-motion';
import { CreditCard, CheckCircle2, ArrowRight, TrendingDown } from 'lucide-react';
import { Reveal } from './Reveal';
import { Button } from '@/components/ui/button';

const financingBenefits = [
  '0% APR for 18 months on approved credit',
  'No money down — pay nothing until the job is done',
  'Plans from $99/month with flexible terms',
  'Soft credit check that won&apos;t hurt your score',
];

export function Financing() {
  return (
    <section id="financing" className="section-padding bg-white">
      <div className="container-narrow mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 shadow-premium-lg sm:px-12 md:py-20">
          {/* Decorative */}
          <div className="absolute inset-0 bg-grid opacity-10" />
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* Left: copy */}
            <div>
              <Reveal>
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange/15 px-4 py-1.5 text-sm font-semibold text-orange">
                  <CreditCard className="h-4 w-4" />
                  Flexible Financing
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                  Affordable Roofing.{' '}
                  <span className="text-gradient-orange">Flexible Financing.</span>
                </h2>
                <p className="mt-5 text-lg text-white/70">
                  A new roof shouldn&apos;t wait because of budget. We&apos;ve partnered
                  with top lenders to offer plans that fit your monthly budget — with
                  options as low as $99/month and zero down.
                </p>

                <div className="mt-8 space-y-3">
                  {financingBenefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-orange" />
                      <span
                        className="text-sm font-medium text-white"
                        dangerouslySetInnerHTML={{ __html: benefit }}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="group rounded-full bg-orange px-7 text-base font-semibold text-white shadow-glow transition-all hover:scale-105 hover:bg-orange/90"
                  >
                    <a href="#estimate">
                      Apply Today
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full border-white/20 bg-white/5 px-7 text-base font-semibold text-white backdrop-blur-md hover:bg-white/10 hover:text-white"
                  >
                    <a href="tel:+12145550199">
                      Talk to a Financing Expert
                    </a>
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Right: card mockup */}
            <Reveal delay={0.2}>
              <motion.div
                whileHover={{ rotateY: -5, rotateX: 5 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="relative mx-auto max-w-sm"
                style={{ perspective: 1000 }}
              >
                {/* Card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange to-orange/70 p-7 shadow-premium-lg">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
                  <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-white/5" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-md">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-6 w-6 text-white"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 11l9-7 9 7" />
                          <path d="M5 10v10h14V10" />
                        </svg>
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wide text-white/80">
                        Summit Peak
                      </span>
                    </div>

                    <div className="mt-8">
                      <div className="text-xs font-medium text-white/70">
                        Monthly Payment
                      </div>
                      <div className="mt-1 font-display text-4xl font-extrabold text-white">
                        $99
                        <span className="text-lg font-medium text-white/70">/mo</span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <div>
                        <div className="text-xs text-white/60">APR</div>
                        <div className="text-sm font-bold text-white">0% for 18 mo</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-white/60">Down Payment</div>
                        <div className="text-sm font-bold text-white">$0</div>
                      </div>
                    </div>

                    <div className="mt-6 h-8 rounded-md bg-white/20" />

                    <div className="mt-3 flex items-center gap-1.5 text-xs text-white/70">
                      <TrendingDown className="h-3 w-3" />
                      Soft credit check — won&apos;t affect your score
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
