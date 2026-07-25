'use client';

import { motion } from 'framer-motion';
import {
  Home,
  Wrench,
  CloudRain,
  Building2,
  Layers,
  Search,
  ArrowUpRight,
} from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from './Reveal';

const services = [
  {
    icon: Home,
    title: 'Roof Replacement',
    desc: 'Full tear-off and premium re-roof installation built to last 30+ years. GAF Master Elite certified.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop',
  },
  {
    icon: Wrench,
    title: 'Roof Repair',
    desc: 'Fast, lasting repairs for leaks, missing shingles, flashing failures, and ventilation issues.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop',
  },
  {
    icon: CloudRain,
    title: 'Storm Damage',
    desc: 'Texas hail and wind experts. We document everything and work directly with your insurance.',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop',
  },
  {
    icon: Building2,
    title: 'Commercial Roofing',
    desc: 'TPO, EPDM, modified bitumen, and metal systems for warehouses, retail, and office buildings.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&auto=format&fit=crop',
  },
  {
    icon: Layers,
    title: 'Metal Roofing',
    desc: 'Standing seam and corrugated metal roofs engineered for energy efficiency and 50-year durability.',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&auto=format&fit=crop',
  },
  {
    icon: Search,
    title: 'Roof Inspection',
    desc: 'Detailed drone-assisted inspections with same-day reports. Free for new homeowners.',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&auto=format&fit=crop',
  },
];

export function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-narrow mx-auto">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-orange/10 px-4 py-1.5 text-sm font-semibold text-orange">
            What We Do
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl">
            Roofing Services Built for{' '}
            <span className="text-gradient-orange">Texas Weather</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            From a single leak to a full commercial re-roof, every project gets the same
            obsessive attention to detail and lifetime workmanship guarantee.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <motion.a
                href="#estimate"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative block h-full overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-premium transition-shadow hover:shadow-premium-lg"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-slate-200">
                  <img
                    src={service.image}
                    alt={`${service.title} - Summit Peak Roofing Dallas`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/10 to-transparent" />
                  <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 backdrop-blur-md shadow-premium">
                    <service.icon className="h-6 w-6 text-navy" strokeWidth={2} />
                  </div>
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-orange text-white opacity-0 shadow-glow transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.desc}
                  </p>
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
