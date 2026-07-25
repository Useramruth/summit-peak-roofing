import { Navbar } from '@/components/site/Navbar';
import { Hero } from '@/components/site/Hero';
import { Stats } from '@/components/site/Stats';
import { Services } from '@/components/site/Services';
import { WhyChooseUs } from '@/components/site/WhyChooseUs';
import { Gallery } from '@/components/site/Gallery';
import { Testimonials } from '@/components/site/Testimonials';
import { Financing } from '@/components/site/Financing';
import { AIAssistant } from '@/components/site/AIAssistant';
import { EstimateForm } from '@/components/site/EstimateForm';
import { Footer } from '@/components/site/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Financing />
      <AIAssistant />
      <EstimateForm />
      <Footer />
    </main>
  );
}
