import { motion } from 'framer-motion';
import { Globe, Star, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PageFade, PageHero, fadeInUp } from '../components/PageHero';

const principles: { title: string; Icon: LucideIcon; text: string }[] = [
  { title: 'Our Mission', Icon: Star, text: 'To provide seamless, reliable, and innovative logistics solutions that empower businesses to grow globally.' },
  { title: 'Our Vision', Icon: Globe, text: 'To be the most trusted logistics partner in West Africa, known for excellence and integrity.' },
  { title: 'Our Values', Icon: Users, text: 'Integrity, Customer Focus, Innovation, and Reliability are at the heart of everything we do.' },
];

export function AboutPage() {
  return (
    <PageFade className="pb-12 pt-24">
      <PageHero title="About Abugem Logistics" description="Your bridge to global commerce, rooted in Sierra Leone." />
      <section className="container mx-auto mb-20 px-6">
        <motion.div {...fadeInUp} className="flex flex-col items-center gap-12 md:flex-row">
          <div className="md:w-1/2"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80" alt="Abugem Logistics office" loading="lazy" className="w-full rounded-2xl shadow-xl" /></div>
          <div className="md:w-1/2"><span className="mb-2 block text-sm font-bold uppercase tracking-widest text-orange-600">Our Story</span><h2 className="mb-6 text-3xl font-bold text-slate-900">Building Bridges Across Oceans</h2><p className="mb-6 leading-relaxed text-slate-600">ABUGEM LOGISTICS CO. (SL) LTD was founded with a singular mission: to simplify global trade for businesses in West Africa. We recognized the need for a logistics partner that combines international standards with deep local knowledge.</p><p className="leading-relaxed text-slate-600">Today, we are proud to be a leading freight forwarder in Sierra Leone, trusted by small businesses and large enterprises alike to deliver their goods safely, on time, and on budget.</p></div>
        </motion.div>
      </section>
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-6"><div className="grid gap-8 text-center md:grid-cols-3">{principles.map(({ title, Icon, text }, index) => <motion.article key={title} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="rounded-xl bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"><div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600"><Icon size={24} /></div><h2 className="mb-2 text-lg font-bold">{title}</h2><p className="text-sm text-slate-600">{text}</p></motion.article>)}</div></div>
      </section>
    </PageFade>
  );
}
