'use client';

import { motion } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  Zap,
  FileText,
  Infinity as InfinityIcon,
  Gem,
  CheckCircle2,
} from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from './Reveal';

const features = [
  { icon: Award, title: 'Licensed & Certified', desc: 'GAF Master Elite and Owens Corning certified installers in Dallas, TX.' },
  { icon: ShieldCheck, title: 'Fully Insured', desc: '$2M general liability and full workers comp on every job, no exceptions.' },
  { icon: Zap, title: 'Fast Response', desc: 'Same-day inspections and 24-hour emergency tarping across DFW.' },
  { icon: FileText, title: 'Insurance Claim Experts', desc: 'We handle the paperwork, meet your adjuster, and fight for full approval.' },
  { icon: InfinityIcon, title: 'Lifetime Warranty', desc: 'Transferable manufacturer warranties plus our own lifetime workmanship guarantee.' },
  { icon: Gem, title: 'Premium Materials', desc: 'We only install Class 4 impact-resistant, wind-rated architectural systems.' },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="section-padding bg-light-gray">
      <div className="container-narrow mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: heading + image */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="mb-4 inline-block rounded-full bg-orange/10 px-4 py-1.5 text-sm font-semibold text-orange">
                Why Summit Peak
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl">
                The Dallas Roofer{' '}
                <span className="text-gradient-orange">Neighbors Recommend</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                We&apos;ve earned 500+ five-star reviews by doing the things most roofers
                skip: showing up on time, writing clear estimates, and standing behind
                every nail we drive.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  'No-deposit financing — pay nothing until your roof passes inspection',
                  'Drone inspections with photo reports you can actually read',
                  'Dedicated project manager from first call to final walkthrough',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-orange" />
                    <span className="text-sm font-medium text-navy">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl bg-slate-200 shadow-premium-lg">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop"
                  alt="Summit Peak Roofing crew installing a new roof in Dallas"
                  className="h-64 w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Right: feature grid */}
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <StaggerItem key={feature.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group h-full rounded-2xl border border-navy/8 bg-white p-6 shadow-premium transition-shadow hover:shadow-premium-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy transition-colors group-hover:bg-orange">
                    <feature.icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.desc}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
