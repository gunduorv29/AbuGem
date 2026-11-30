import { motion } from 'framer-motion';
import { ArrowRight, Box, ClipboardCheck, Globe, Package, Ship, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { NavigateTo } from '../App';
import { PageHero, PageFade, fadeInUp } from '../components/PageHero';

const services: { title: string; Icon: LucideIcon; desc: string; img: string }[] = [
  { title: 'Containers and cargo shipping', Icon: Ship, desc: 'Efficient handling of containerized cargo and shipping solutions for global transport.', img: 'https://images.unsplash.com/photo-1494412651409-1c21a12b21d2?auto=format&fit=crop&w=800&q=80' },
  { title: 'Clearing and forwarding services', Icon: ClipboardCheck, desc: 'Comprehensive customs clearance and freight forwarding to streamline your logistics.', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80' },
  { title: 'Stationery and office supplies', Icon: Package, desc: 'Procurement and delivery of stationery and office supplies for businesses.', img: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80' },
  { title: 'Building Materials and construction support', Icon: Globe, desc: 'Supply and logistics support for building materials and construction projects.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },
  { title: 'General supplies', Icon: Box, desc: 'Wide range of general supplies and procurement services.', img: 'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&w=800&q=80' },
  { title: 'Machines, Trucks and Trailers', Icon: Truck, desc: 'Rental, sales, and maintenance of machines, trucks, and trailers.', img: 'https://images.unsplash.com/photo-1601584115197-40cc3450e814?auto=format&fit=crop&w=800&q=80' },
];

export function ServicesPage({ navigate }: { navigate: NavigateTo }) {
  return (
    <PageFade className="pb-12 pt-24">
      <PageHero title="Our Services" description="Comprehensive logistics solutions tailored to meet the unique demands of your supply chain." />
      <div className="container mx-auto mb-24 px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, Icon, desc, img }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} whileHover={{ y: -5 }} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-2xl">
              <div className="relative h-48 overflow-hidden"><div className="absolute inset-0 z-10 bg-slate-900/40 transition-colors group-hover:bg-slate-900/20" /><img src={img} alt={title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="absolute right-4 top-4 z-20 rounded-xl bg-white/90 p-3 text-orange-600 shadow-lg backdrop-blur-sm"><Icon size={24} /></div></div>
              <div className="p-8"><h2 className="mb-3 text-xl font-bold text-slate-900">{title}</h2><p className="mb-6 text-sm leading-relaxed text-slate-600">{desc}</p><button type="button" onClick={() => navigate('contact')} className="flex items-center gap-1 text-sm font-bold text-orange-600 hover:text-orange-700">Get a Quote <ArrowRight size={14} /></button></div>
            </motion.article>
          ))}
        </div>
      </div>
      <section className="bg-orange-50 py-20">
        <motion.div {...fadeInUp} className="container mx-auto px-6 text-center"><h2 className="mb-4 text-3xl font-bold text-slate-900">Not sure what you need?</h2><p className="mb-8 text-slate-600">Our logistics experts are here to help you plan the perfect shipping strategy.</p><button type="button" onClick={() => navigate('contact')} className="rounded-lg bg-orange-600 px-8 py-3 font-bold text-white transition-colors hover:bg-orange-700">Contact Us Today</button></motion.div>
      </section>
    </PageFade>
  );
}
