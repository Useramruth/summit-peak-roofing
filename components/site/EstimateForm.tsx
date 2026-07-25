'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Home,
  MessageSquare,
  Upload,
  Send,
  CheckCircle2,
  Loader2,
  Shield,
  Clock,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Reveal } from './Reveal';
import { supabase } from '@/lib/supabase';

const roofTypes = [
  'Residential - Asphalt Shingle',
  'Residential - Metal',
  'Residential - Tile',
  'Commercial - Flat Roof',
  'Commercial - Metal',
  'Storm Damage Repair',
  'Not Sure Yet',
];

export function EstimateForm() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    roofType: '',
    message: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length > 5) {
      setError('Maximum 5 images allowed.');
      return;
    }
    setFiles(selected);
    setError(null);
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const { error: insertError } = await supabase
        .from('estimate_requests')
        .insert({
          name: form.name,
          phone: form.phone,
          email: form.email,
          address: form.address,
          roof_type: form.roofType,
          message: form.message || null,
          image_urls: files.map((f) => f.name),
        });

      if (insertError) throw insertError;

      setSuccess(true);
      setForm({ name: '', phone: '', email: '', address: '', roofType: '', message: '' });
      setFiles([]);
    } catch (err) {
      setError('Something went wrong. Please call us at (214) 555-0199 and we\'ll take care of you.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="estimate" className="section-padding bg-light-gray">
      <div className="container-narrow mx-auto">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          {/* Left: copy + trust */}
          <div className="lg:col-span-2">
            <Reveal>
              <span className="mb-4 inline-block rounded-full bg-orange/10 px-4 py-1.5 text-sm font-semibold text-orange">
                Free Estimate
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl">
                Get Your Free Roofing{' '}
                <span className="text-gradient-orange">Estimate Today</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                No cost. No obligation. No pressure. Just a thorough inspection and an
                honest, itemized quote — usually within 24 hours.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: Clock, title: '24-Hour Response', desc: 'We call you back within one business day, guaranteed.' },
                  { icon: Shield, title: 'Zero Risk', desc: 'Free inspection, free quote. You decide if we move forward.' },
                  { icon: CheckCircle2, title: 'No Deposit Required', desc: 'Pay nothing until your roof passes final inspection.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-premium">
                      <item.icon className="h-5 w-5 text-orange" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-navy">
                        {item.title}
                      </div>
                      <div className="text-sm text-muted-foreground">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-navy p-6">
                <div className="text-sm text-white/60">Emergency? Don&apos;t wait.</div>
                <a
                  href="tel:+12145550199"
                  className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-white transition-colors hover:text-orange"
                >
                  <Phone className="h-6 w-6 text-orange" />
                  (214) 555-0199
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-navy/8 bg-white p-6 shadow-premium-lg sm:p-8">
                <AnimatePresence mode="wait">
                  {success ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                        className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
                      >
                        <CheckCircle2 className="h-10 w-10 text-green-600" />
                      </motion.div>
                      <h3 className="font-display text-2xl font-bold text-navy">
                        Request Received!
                      </h3>
                      <p className="mt-3 max-w-sm text-muted-foreground">
                        Thank you! One of our roofing specialists will call you within 24
                        hours to schedule your free inspection.
                      </p>
                      <Button
                        onClick={() => setSuccess(false)}
                        variant="outline"
                        className="mt-6 rounded-full border-navy/15 text-navy"
                      >
                        Submit Another Request
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      {/* Name + Phone */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-navy">Full Name *</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/30" />
                            <Input
                              id="name"
                              required
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              placeholder="John Smith"
                              className="border-navy/10 bg-light-gray/50 pl-10 text-navy placeholder:text-navy/30 focus-visible:ring-orange/30"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-navy">Phone *</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/30" />
                            <Input
                              id="phone"
                              type="tel"
                              required
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="(214) 555-0100"
                              className="border-navy/10 bg-light-gray/50 pl-10 text-navy placeholder:text-navy/30 focus-visible:ring-orange/30"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Email + Address */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-navy">Email *</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/30" />
                            <Input
                              id="email"
                              type="email"
                              required
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              placeholder="john@email.com"
                              className="border-navy/10 bg-light-gray/50 pl-10 text-navy placeholder:text-navy/30 focus-visible:ring-orange/30"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="address" className="text-navy">Property Address *</Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/30" />
                            <Input
                              id="address"
                              required
                              value={form.address}
                              onChange={(e) => setForm({ ...form, address: e.target.value })}
                              placeholder="123 Main St, Dallas, TX"
                              className="border-navy/10 bg-light-gray/50 pl-10 text-navy placeholder:text-navy/30 focus-visible:ring-orange/30"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Roof type */}
                      <div className="space-y-2">
                        <Label htmlFor="roofType" className="text-navy">Roof Type *</Label>
                        <Select
                          value={form.roofType}
                          onValueChange={(val) => setForm({ ...form, roofType: val })}
                        >
                          <SelectTrigger className="border-navy/10 bg-light-gray/50 text-navy focus:ring-orange/30">
                            <SelectValue placeholder="Select your roof type" />
                          </SelectTrigger>
                          <SelectContent>
                            {roofTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-navy">
                          Tell us about your roofing needs
                        </Label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-navy/30" />
                          <Textarea
                            id="message"
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            placeholder="Describe the issue, timeline, or any questions you have..."
                            className="min-h-[100px] border-navy/10 bg-light-gray/50 pl-10 text-navy placeholder:text-navy/30 focus-visible:ring-orange/30"
                          />
                        </div>
                      </div>

                      {/* File upload */}
                      <div className="space-y-2">
                        <Label className="text-navy">Upload Roof Photos (Optional)</Label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-navy/15 bg-light-gray/50 px-4 py-6 text-center transition-colors hover:border-orange/40 hover:bg-orange/5"
                        >
                          <Upload className="h-6 w-6 text-navy/40" />
                          <span className="text-sm font-medium text-navy/60">
                            Click to upload photos of your roof
                          </span>
                          <span className="text-xs text-navy/40">PNG, JPG up to 5 images</span>
                        </button>

                        {/* File previews */}
                        {files.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {files.map((file, i) => (
                              <div
                                key={i}
                                className="relative group"
                              >
                                <div className="flex items-center gap-2 rounded-lg bg-light-gray px-3 py-2 text-xs font-medium text-navy">
                                  <Home className="h-3 w-3 text-orange" />
                                  <span className="max-w-[120px] truncate">{file.name}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeFile(i)}
                                  className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-navy text-white"
                                >
                                  <X className="h-2.5 w-2.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Error */}
                      {error && (
                        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                          {error}
                        </div>
                      )}

                      {/* Submit */}
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="group w-full rounded-xl bg-orange py-6 text-base font-semibold text-white shadow-glow transition-all hover:scale-[1.02] hover:bg-orange/90 disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Sending Request...
                          </>
                        ) : (
                          <>
                            Get My Free Estimate
                            <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </Button>

                      <p className="text-center text-xs text-navy/40">
                        By submitting, you agree to be contacted about your roofing
                        project. We never share your info.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
