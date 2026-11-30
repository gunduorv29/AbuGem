import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { NavigateTo } from '../App';
import { fadeInUp, PageFade } from '../components/PageHero';

const strengths = [
  { title: 'Global Reach, Local Touch', desc: 'Expert handling in Freetown with connections to 150+ countries.' },
  { title: 'Secure Warehousing', desc: 'State-of-the-art storage facilities ensuring cargo safety.' },
  { title: '24/7 Real-Time Tracking', desc: 'End-to-end visibility for every single shipment.' },
];

export function HomePage({ navigate }: { navigate: NavigateTo }) {
  const [trackingInput, setTrackingInput] = useState('');

  const handleTrack = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const waybill = trackingInput.trim();
    if (waybill) navigate('track', waybill);
  };

  return (
    <PageFade>
      <header className="relative flex min-h-[600px] h-[90vh] items-center justify-center overflow-hidden pt-24 md:pt-0">
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-900/90 to-slate-900/60" />
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')" }} />
        <div className="container relative z-20 mx-auto px-6">
          <div className="max-w-4xl">
            <div className="mb-6 inline-block rounded-full border border-orange-500/30 bg-orange-600/20 px-4 py-1 backdrop-blur-sm"><span className="text-xs font-bold uppercase tracking-wider text-orange-400">Your Trusted Partner in Global Shipping and Supplies</span></div>
            <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] text-white md:text-6xl lg:text-7xl">Connect Your Business to the <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">World.</span></h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">Abugem Logistics Co. provides reliable, scalable, and secure freight solutions. From Sierra Leone to the globe, we ensure your cargo moves with precision.</p>
            <form onSubmit={handleTrack} className="flex max-w-lg flex-col gap-2 rounded-xl bg-white p-2 shadow-2xl md:flex-row">
              <label className="flex flex-1 items-center rounded-lg border border-slate-200 bg-slate-50 px-4 transition-colors focus-within:border-orange-500">
                <Search className="mr-3 shrink-0 text-slate-400" size={20} />
                <input type="text" placeholder="Enter Waybill (e.g., ABU-8821)" aria-label="Tracking Number" className="w-full bg-transparent py-3 font-medium text-slate-700 outline-none placeholder:text-slate-400 md:py-4" value={trackingInput} onChange={(event) => setTrackingInput(event.target.value)} />
              </label>
              <button type="submit" className="flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-8 py-3 font-bold text-white transition-all hover:bg-orange-700 active:scale-95 md:py-4">Track Cargo <ArrowRight size={18} /></button>
            </form>
          </div>
        </div>
      </header>

      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="flex flex-col items-center gap-16 lg:flex-row">
            <div className="lg:w-1/2">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-orange-600">Why Choose Abugem</span>
              <h2 className="mb-6 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">Reliability You Can<br />Count On.</h2>
              <p className="mb-8 text-lg leading-relaxed text-slate-600">We don't just move boxes; we move businesses. With a robust global network and deep local expertise in Sierra Leone and West Africa, Abugem Logistics bridges the gap between efficiency and care.</p>
              <div className="space-y-6">
                {strengths.map((item) => <div key={item.title} className="flex gap-4"><div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600"><CheckCircle size={20} /></div><div><h3 className="text-lg font-bold text-slate-900">{item.title}</h3><p className="text-slate-500">{item.desc}</p></div></div>)}
              </div>
            </div>
            <div className="relative lg:w-1/2">
              <div className="animate-blob absolute -left-10 top-10 h-20 w-20 rounded-full bg-orange-500 opacity-70 mix-blend-multiply blur-xl" />
              <div className="animate-blob animation-delay-2000 absolute -right-10 top-10 h-20 w-20 rounded-full bg-blue-500 opacity-70 mix-blend-multiply blur-xl" />
              <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Logistics workers handling cargo" loading="lazy" className="relative z-10 w-full rounded-2xl border-4 border-white shadow-2xl" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-orange-600 py-20 text-center text-white">
        <motion.div {...fadeInUp} className="container mx-auto px-6">
          <h2 className="mb-6 text-3xl font-extrabold md:text-4xl">Ready to Move Your Cargo?</h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-orange-100">Get a competitive quote today and experience the difference of working with a true logistics partner.</p>
          <button type="button" onClick={() => navigate('contact')} className="rounded-lg bg-white px-8 py-4 font-bold text-orange-600 shadow-lg transition-colors hover:bg-slate-50">Get a Free Quote</button>
        </motion.div>
      </section>
    </PageFade>
  );
}
