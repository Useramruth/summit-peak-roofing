'use client';

import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Button } from '@/components/ui/button';

const chatMessages = [
  {
    role: 'user',
    text: 'How much does a new roof cost in Dallas?',
  },
  {
    role: 'bot',
    text: 'Great question! For a typical 2,000 sq ft Dallas home, an architectural shingle roof runs $8,500–$14,000 depending on pitch and materials. Want a free itemized estimate?',
  },
  {
    role: 'user',
    text: 'My roof was damaged by hail. Will insurance cover it?',
  },
  {
    role: 'bot',
    text: 'Most Texas homeowners policies cover hail damage. We do a free drone inspection, document everything, and meet your adjuster on-site to make sure the claim is approved. Shall I schedule an inspection?',
  },
];

export function AIAssistant() {
  return (
    <section className="section-padding bg-light-gray">
      <div className="container-narrow mx-auto">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: copy */}
          <div>
            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange/10 px-4 py-1.5 text-sm font-semibold text-orange">
                <Sparkles className="h-4 w-4" />
                AI Roofing Assistant
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl">
                Need Roofing Help?{' '}
                <span className="text-gradient-orange">Just Ask.</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Our AI Roofing Assistant is trained on 15 years of Dallas roofing
                expertise. Get instant answers on costs, insurance claims, materials, and
                financing — 24/7, no waiting on hold.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="group rounded-full bg-navy px-7 text-base font-semibold text-white shadow-premium transition-all hover:scale-105 hover:bg-navy-light"
                >
                  <a href="#estimate">
                    Start Chatting
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-navy/15 px-7 text-base font-semibold text-navy hover:bg-navy/5"
                >
                  <a href="tel:+12145550199">
                    Or Call a Human
                  </a>
                </Button>
                </div>
            </Reveal>
          </div>

          {/* Right: chatbot UI */}
          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-premium-lg">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-navy/8 bg-navy px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-orange">
                    <Bot className="h-5 w-5 text-white" />
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-navy bg-green-400" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-white">
                      Summit AI Assistant
                    </div>
                    <div className="flex items-center gap-1 text-xs text-white/60">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                      Online now
                    </div>
                  </div>
                </div>
                <Sparkles className="h-5 w-5 text-orange" />
              </div>

              {/* Messages */}
              <div className="space-y-4 p-5" style={{ minHeight: '380px' }}>
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.3, duration: 0.4 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'bot' && (
                      <div className="mr-2 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-orange/10">
                        <Bot className="h-4 w-4 text-orange" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'rounded-br-sm bg-navy text-white'
                          : 'rounded-bl-sm bg-light-gray text-navy'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}

                {/* Typing indicator */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.4 }}
                  className="flex items-center gap-2"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange/10">
                    <Bot className="h-4 w-4 text-orange" />
                  </div>
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-light-gray px-4 py-3">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: dot * 0.15,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-navy/40"
                      />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Input */}
              <div className="border-t border-navy/8 p-4">
                <div className="flex items-center gap-2 rounded-xl bg-light-gray p-2">
                  <input
                    type="text"
                    placeholder="Ask about roofing costs, insurance..."
                    className="flex-1 bg-transparent px-3 text-sm text-navy placeholder:text-navy/40 focus:outline-none"
                    readOnly
                  />
                  <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange text-white transition-transform hover:scale-105">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
