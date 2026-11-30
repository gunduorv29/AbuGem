import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import type { NavigateTo, PageId } from '../App';

const navLinks: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'track', label: 'Track & Trace' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activePage: PageId;
  navigate: NavigateTo;
}

export function Navbar({ activePage, navigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Only the home page has a dark hero behind the transparent navbar.
  // Every other page starts with a light background, so the header must be solid there.
  const solidHeader = scrolled || activePage !== 'home';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const followLink = (page: PageId) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed z-50 w-full transition-all duration-300 ${solidHeader ? 'bg-white/95 py-3 shadow-lg backdrop-blur-md' : 'bg-transparent py-5'}`} aria-label="Main navigation">
      <div className="container mx-auto flex items-center justify-between px-6">
        <button type="button" className="flex items-center gap-3 text-left" onClick={() => followLink('home')} aria-label="Abugem Logistics home">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-600 text-white shadow-lg"><Globe size={24} /></span>
          <span className="flex flex-col">
            <span className={`text-xl font-bold leading-none tracking-tight ${solidHeader ? 'text-slate-900' : 'text-white'}`}>ABUGEM</span>
            <span className={`text-[10px] font-semibold uppercase tracking-widest ${solidHeader ? 'text-orange-600' : 'text-orange-400'}`}>Logistics Co. (SL) Ltd</span>
          </span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button key={link.id} type="button" aria-current={activePage === link.id ? 'page' : undefined} onClick={() => followLink(link.id)} className={`text-sm font-medium transition-colors hover:text-orange-500 ${activePage === link.id ? 'text-orange-500' : solidHeader ? 'text-slate-600' : 'text-white/90'}`}>
              {link.label}
            </button>
          ))}
          <button type="button" onClick={() => followLink('contact')} className="rounded-full bg-orange-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-orange-700">Get Quote</button>
        </div>

        <button type="button" className={`rounded-lg p-2 shadow-md transition-transform active:scale-95 md:hidden ${solidHeader ? 'bg-slate-100 text-slate-900' : 'bg-white text-blue-900'}`} onClick={() => setMobileMenuOpen((open) => !open)} aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-b border-slate-100 bg-white shadow-xl md:hidden">
            <div className="flex flex-col gap-1 p-6">
              {navLinks.map((link) => (
                <button key={link.id} type="button" onClick={() => followLink(link.id)} className="border-b border-slate-50 py-3 text-left font-medium text-slate-800 last:border-0 hover:text-orange-600">{link.label}</button>
              ))}
              <button type="button" onClick={() => followLink('contact')} className="mt-2 w-full rounded-lg bg-orange-600 py-3 font-bold text-white">Request a Quote</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
