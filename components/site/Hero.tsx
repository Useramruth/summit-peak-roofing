'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield, Star, Clock, BadgeCheck, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const trustBadges = [
  { icon: Star, label: '4.9 Google Reviews' },
  { icon: BadgeCheck, label: 'Licensed' },
  { icon: Shield, label: 'Insured' },
  { icon: Clock, label: '24/7 Emergency' },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-navy pt-20">
      {/* Background image with overlay */}
      <div className="absolute inset-0 bg-navy">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&auto=format&fit=crop"
          alt="Premium Dallas roofing installation by Summit Peak Roofing"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/80 to-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      </div>

      {/* Decorative grid */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Floating accent orb */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-orange/20 blur-3xl"
      />

      <div className="container-narrow relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] flex-col justify-center px-5 py-20 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-orange opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
            </span>
            <span className="text-sm font-medium text-white/90">
              Dallas&apos; #1 Rated Roofing Company
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Protect Your Home With{' '}
            <span className="relative">
              <span className="text-gradient-orange">Roofing Built To Last</span>
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.8 }}
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
              >
                <motion.path
                  d="M2 9C75 3 225 3 298 9"
                  stroke="#F97316"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
          >
            Premium residential and commercial roofing solutions trusted by thousands of
            homeowners across Texas. Licensed, insured, and built to outlast every storm.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="lg"
              className="group rounded-full bg-orange px-7 py-6 text-base font-semibold text-white shadow-glow transition-all hover:scale-105 hover:bg-orange/90"
            >
              <a href="#estimate">
                Get Free Estimate
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/20 bg-white/5 px-7 py-6 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10 hover:text-white"
            >
              <a href="tel:+12145550199">
                <Phone className="mr-2 h-5 w-5" />
                Emergency Roofing
              </a>
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-sm font-medium text-white/75"
              >
                <badge.icon className="h-5 w-5 text-orange" />
                {badge.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
}
