import { motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle, ExternalLink, HelpCircle, Info, MapPin, Truck, Users } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import type { NavigateTo } from '../App';
import { fadeInUp, PageFade } from '../components/PageHero';

type TrackingStatus = 'idle' | 'loading' | 'success' | 'error';
interface TrackingLocationState { trackingId?: string }
const timelineEvents = [
  { date: 'Oct 24, 08:30 AM', title: 'Out for Delivery', location: 'Freetown, SL' },
  { date: 'Oct 23, 06:45 PM', title: 'Arrived at Sort Facility', location: 'Lungi Int. Airport' },
  { date: 'Oct 22, 10:15 AM', title: 'Customs Clearance Completed', location: 'London Heathrow, UK' },
  { date: 'Oct 21, 09:00 PM', title: 'Departed Origin Facility', location: 'London, UK' },
  { date: 'Oct 21, 04:30 PM', title: 'Shipment Picked Up', location: 'Manchester, UK' },
];
const shipmentDetails = [
  { label: 'Service Type', value: 'Express Air', valueClass: 'text-slate-900' },
  { label: 'Total Weight', value: '4.5 kg', valueClass: 'text-slate-900' },
  { label: 'Pieces', value: '2', valueClass: 'text-slate-900' },
  { label: 'Payment Status', value: 'Paid', valueClass: 'text-green-600' },
];

export function TrackingPage({ navigate }: { navigate: NavigateTo }) {
  const location = useLocation();
  const initialTrackingId = (location.state as TrackingLocationState | null)?.trackingId ?? '';
  const [localId, setLocalId] = useState(initialTrackingId);
  const [status, setStatus] = useState<TrackingStatus>('idle');

  const search = (value: string) => {
    const id = value.trim();
    if (!id) return;
    setLocalId(id);
    setStatus('loading');
    window.setTimeout(() => setStatus(id.toUpperCase().includes('ERR') ? 'error' : 'success'), 1500);
  };

  useEffect(() => {
    if (initialTrackingId) search(initialTrackingId);
    // Search only once when arriving from the home-page waybill form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    search(localId);
  };

  return (
    <PageFade className="min-h-screen bg-slate-50 pb-12 pt-24">
      <div className="container mx-auto px-6">
        <button type="button" onClick={() => navigate('home')} className="mb-8 flex items-center font-medium text-slate-500 transition-colors hover:text-orange-600"><ArrowLeft size={18} className="mr-2" />Back to Home</button>
        <motion.section {...fadeInUp} className="relative mb-12 overflow-hidden rounded-2xl bg-slate-900 p-6 text-center shadow-xl sm:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/20 to-transparent" />
          <h1 className="relative z-10 mb-6 text-3xl font-bold text-white">Track Your Shipment</h1>
          <form onSubmit={handleSearch} className="relative z-10 mx-auto flex max-w-2xl flex-col gap-4 md:flex-row">
            <input type="text" value={localId} onChange={(event) => setLocalId(event.target.value)} placeholder="Enter Waybill Number (e.g., ABU-8821)" aria-label="Tracking Number" className="min-w-0 flex-1 rounded-lg px-6 py-4 font-medium text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-orange-500/50" />
            <button type="submit" disabled={status === 'loading'} className="flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-8 py-4 font-bold text-white transition-colors hover:bg-orange-700 disabled:bg-orange-400">{status === 'loading' ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Tracking...</> : 'Track Now'}</button>
          </form>
        </motion.section>

        {status === 'loading' && <div role="status" className="flex flex-col items-center justify-center py-20"><span className="mb-4 h-16 w-16 animate-spin rounded-full border-4 border-slate-200 border-t-orange-600" /><p className="font-medium text-slate-500">Locating shipment {localId}...</p></div>}

        {status === 'idle' && <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="Tracking help">
          <article className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-orange-500"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white"><Info size={24} /></span><h2 className="mb-2 font-bold text-slate-900">Where is my tracking ID?</h2><p className="text-sm text-slate-500">You can find the tracking number on your waybill document or confirmation email.</p></article>
          <article className="group rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-orange-500"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white"><HelpCircle size={24} /></span><h2 className="mb-2 font-bold text-slate-900">Having trouble tracking?</h2><p className="text-sm text-slate-500">If your status isn't updating, please contact our support team for manual assistance.</p></article>
          <button type="button" onClick={() => navigate('contact')} className="group rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-orange-500"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white"><Users size={24} /></span><span className="mb-2 block font-bold text-slate-900">Client Login</span><span className="block text-sm text-slate-500">Corporate clients — contact us to set up bulk shipment tracking access for your account.</span></button>
        </section>}

        {status === 'error' && <section role="alert" className="rounded-2xl border border-red-100 bg-red-50 py-12 text-center"><div className="mb-4 flex justify-center text-red-500"><AlertTriangle size={48} /></div><h2 className="mb-2 text-xl font-bold text-red-900">Shipment Not Found</h2><p className="mb-6 text-red-700">We couldn't find a shipment with ID <strong>{localId}</strong>. Please check the number and try again.</p><button type="button" onClick={() => navigate('contact')} className="mx-auto flex items-center gap-1 font-bold text-orange-600 hover:underline">Contact Support <ArrowRight size={16} /></button></section>}

        {status === 'success' && <section className="grid gap-8 lg:grid-cols-3" aria-label="Shipment result">
          <div className="space-y-8 lg:col-span-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="mb-1 text-sm font-semibold uppercase tracking-wider text-slate-500">Waybill Number</p><h2 className="break-all text-3xl font-extrabold tracking-tight text-slate-900">{localId}</h2></div><span className="inline-flex w-fit items-center rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700"><Truck size={16} className="mr-2" />In Transit</span></div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1.5, ease: 'easeOut' }} className="h-full bg-orange-500" /></div>
              <div className="mt-3 flex justify-between gap-2 text-xs font-bold uppercase tracking-wide text-slate-500"><span>Origin: Manchester</span><span>Est. Delivery: Today</span></div>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h2 className="mb-8 text-lg font-bold text-slate-900">Shipment Progress</h2><ol className="relative space-y-8 before:absolute before:bottom-0 before:left-3.5 before:top-2 before:w-0.5 before:bg-slate-100">{timelineEvents.map((event, index) => <motion.li key={event.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="relative pl-10"><span className={`absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border-4 border-white shadow-sm ${index === 0 ? 'bg-orange-500' : 'bg-slate-300'}`}>{index === 0 && <span className="h-2 w-2 rounded-full bg-white" />}</span><div className="flex flex-col sm:flex-row sm:items-start sm:justify-between"><div><h3 className={`font-bold ${index === 0 ? 'text-slate-900' : 'text-slate-600'}`}>{event.title}</h3><p className="text-sm text-slate-500">{event.location}</p></div><time className="mt-1 w-fit rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-400 sm:mt-0">{event.date}</time></div></motion.li>)}</ol></article>
          </div>
          <aside className="space-y-8">
            <a href="https://www.google.com/maps/search/Freetown+Sierra+Leone" target="_blank" rel="noreferrer" className="group relative block h-64 overflow-hidden rounded-2xl bg-slate-900 shadow-lg" aria-label="Open Freetown location in Google Maps"><img src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=800&q=80" alt="Map preview" loading="lazy" className="h-full w-full object-cover opacity-40 transition-opacity group-hover:opacity-55" /><span className="map-beacon absolute left-1/2 top-1/2" /><span className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white"><MapPin size={40} className="mb-2 animate-bounce text-orange-500" /><strong className="text-lg">Live Map View</strong><span className="mt-1 flex items-center gap-1 text-xs text-slate-300">Click to open in Google Maps <ExternalLink size={12} /></span></span></a>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="mb-4 border-b border-slate-100 pb-2 font-bold text-slate-900">Shipment Details</h2><dl className="space-y-4">{shipmentDetails.map(({ label, value, valueClass }) => <div key={label} className="flex justify-between gap-4"><dt className="text-sm text-slate-500">{label}</dt><dd className={`text-right text-sm font-bold ${valueClass}`}>{value}</dd></div>)}</dl></article>
          </aside>
        </section>}
      </div>
    </PageFade>
  );
}
