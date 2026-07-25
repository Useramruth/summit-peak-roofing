'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from './Reveal';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Homeowner',
    location: 'Highland Park, Dallas',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop',
    quote:
      'After the May hailstorm, three roofers told me I needed a full replacement. Summit Peak did a drone inspection, showed me exactly which sections were damaged, and worked with my insurance to get everything covered. Honest, fast, and the roof looks incredible.',
  },
  {
    name: 'Marcus Thompson',
    role: 'Commercial Property Owner',
    location: 'Downtown Dallas',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop',
    quote:
      'They re-roofed our 40,000 sq ft warehouse with zero disruption to our operations. Project manager on-site every day, daily progress photos, and finished two days ahead of schedule. This is how commercial roofing should be done.',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Homeowner',
    location: 'Plano, TX',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop',
    quote:
      'I was dreading the insurance claim process after wind tore off half my shingles. Summit Peak handled the entire claim, met the adjuster on-site, and I paid nothing until the work was done. The financing made it stress-free. 10 out of 10.',
  },
];

export function Testimonials() {
  return (
    <section className="section-padding relative overflow-hidden bg-navy">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-orange/10 blur-3xl"
      />

      <div className="container-narrow relative z-10 mx-auto">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-orange/15 px-4 py-1.5 text-sm font-semibold text-orange">
            Customer Stories
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Trusted by{' '}
            <span className="text-gradient-orange">5,000+ Texas Families</span>
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Real reviews from real homeowners and business owners across DFW. We earn
            every star.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="flex h-full flex-col rounded-2xl glass-dark p-7 shadow-premium-lg"
              >
                {/* Quote icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange/15">
                  <Quote className="h-6 w-6 text-orange" />
                </div>

                {/* Rating */}
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-orange text-orange" />
                  ))}
                </div>

                {/* Quote */}
                <p className="flex-1 text-sm leading-relaxed text-white">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-12 w-12 flex-shrink-0 rounded-full object-cover ring-2 ring-orange/30"
                  />
                  <div>
                    <div className="font-display text-sm font-bold text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-white/60">
                      {t.role} &middot; {t.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Rating badge */}
        <Reveal delay={0.2} className="mt-12 flex justify-center">
          <div className="flex items-center gap-4 rounded-full glass-dark px-6 py-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-orange text-orange" />
              ))}
            </div>
            <span className="text-sm font-semibold text-white">
              4.9 / 5.0 from 527 Google Reviews
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
