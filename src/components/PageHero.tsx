import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' as const },
};

export function PageHero({ title, description }: { title: string; description: string }) {
  return (
    <header className="mb-16 bg-slate-900 py-20 text-white">
      <div className="container mx-auto px-6 text-center">
        <motion.h1 {...fadeInUp} className="mb-4 text-4xl font-extrabold md:text-5xl">{title}</motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.6 }} className="mx-auto max-w-2xl text-lg text-slate-400">{description}</motion.p>
      </div>
    </header>
  );
}

export function PageFade({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={className}>{children}</motion.div>;
}
