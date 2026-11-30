import { Globe, MapPin, Phone } from 'lucide-react';
import type { NavigateTo, PageId } from '../App';

const quickLinks: { id: PageId; label: string }[] = [
  { id: 'track', label: 'Track Shipment' },
  { id: 'contact', label: 'Request Quote' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Company' },
];

export function Footer({ navigate }: { navigate: NavigateTo }) {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 py-16 text-slate-300">
      <div className="container mx-auto grid gap-12 px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-orange-600 text-white"><Globe size={18} /></span>
            <span className="text-xl font-bold tracking-tight text-white">ABUGEM <span className="text-orange-500">LOGISTICS</span></span>
          </div>
          <p className="mb-6 max-w-sm leading-relaxed text-slate-400">Abugem Logistics Co. (SL) Ltd is your trusted partner for global freight forwarding, customs brokerage, and supply chain solutions.</p>
        </div>
        <div>
          <h2 className="mb-6 font-bold text-white">Quick Links</h2>
          <ul className="space-y-3">
            {quickLinks.map((link) => <li key={link.id}><button type="button" onClick={() => navigate(link.id)} className="transition-colors hover:text-orange-500">{link.label}</button></li>)}
          </ul>
        </div>
        <div>
          <h2 className="mb-6 font-bold text-white">Contact Us</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3"><Phone size={18} className="mt-1 shrink-0 text-orange-500" /><span><a href="tel:+23276000000">+232 76 000 000</a><br /><a href="tel:+23230000000">+232 30 000 000</a></span></li>
            <li className="flex items-start gap-3"><MapPin size={18} className="mt-1 shrink-0 text-orange-500" /><span>12 Pademba Road,<br />Freetown, Sierra Leone</span></li>
            <li className="flex items-center gap-3"><Globe size={18} className="shrink-0 text-orange-500" /><a href="mailto:info@abugemlogistics.sl">info@abugemlogistics.sl</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-12 border-t border-slate-800 px-6 pt-8 text-center text-sm text-slate-500">&copy; {new Date().getFullYear()} ABUGEM LOGISTICS CO. (SL) LTD. All rights reserved.</div>
    </footer>
  );
}
