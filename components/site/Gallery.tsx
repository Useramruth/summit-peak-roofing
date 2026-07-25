'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from './Reveal';
import { useState } from 'react';

const galleryItems = [
  {
    before: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&auto=format&fit=crop',
    title: 'Storm Damage Restoration',
    location: 'Plano, TX',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    before: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&auto=format&fit=crop',
    title: 'Metal Roof Upgrade',
    location: 'Frisco, TX',
    span: '',
  },
  {
    before: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&auto=format&fit=crop',
    title: 'Commercial Flat Roof',
    location: 'Dallas, TX',
    span: '',
  },
  {
    before: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=900&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&auto=format&fit=crop',
    title: 'Full Roof Replacement',
    location: 'Arlington, TX',
    span: 'lg:col-span-2',
  },
];

function BeforeAfterCard({
  item,
}: {
  item: (typeof galleryItems)[number];
}) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onHoverStart={() => setShowAfter(true)}
      onHoverEnd={() => setShowAfter(false)}
      onClick={() => setShowAfter(!showAfter)}
      className={`group relative h-full min-h-[280px] cursor-pointer overflow-hidden rounded-2xl shadow-premium ${item.span}`}
    >
      {/* Before image */}
      <motion.img
        src={item.before}
        alt={`Before - ${item.title} in ${item.location}`}
        className="absolute inset-0 h-full w-full object-cover"
        animate={{ opacity: showAfter ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      />
      {/* After image */}
      <motion.img
        src={item.after}
        alt={`After - ${item.title} in ${item.location}`}
        className="absolute inset-0 h-full w-full object-cover"
        animate={{ opacity: showAfter ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />

      {/* Label badge */}
      <div className="absolute right-4 top-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide backdrop-blur-md transition-colors ${
            showAfter ? 'bg-orange text-white' : 'bg-white/80 text-navy'
          }`}
        >
          {showAfter ? 'After' : 'Before'}
        </span>
      </div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
          <span>{item.location}</span>
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </div>
      </div>

      {/* Hover hint */}
      <div className="absolute bottom-5 right-5 opacity-0 transition-opacity group-hover:opacity-100">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {showAfter ? 'Release for Before' : 'Hover for After'}
        </span>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container-narrow mx-auto">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-orange/10 px-4 py-1.5 text-sm font-semibold text-orange">
            Recent Work
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl">
            Before &amp; After{' '}
            <span className="text-gradient-orange">Transformations</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Hover any project to see the difference. Every roof below was completed in
            the last 90 days across the Dallas-Fort Worth metroplex.
          </p>
        </Reveal>

        <Stagger
          stagger={0.08}
          className="grid auto-rows-[280px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {galleryItems.map((item) => (
            <StaggerItem key={item.title} className={item.span}>
              <BeforeAfterCard item={item} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
