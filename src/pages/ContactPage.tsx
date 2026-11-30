import { motion } from 'framer-motion';
import { CheckCircle, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { PageFade, PageHero } from '../components/PageHero';

type FormStatus = 'idle' | 'submitting' | 'success';
type FormField = 'firstName' | 'lastName' | 'phone' | 'email' | 'subject' | 'message';
type ContactForm = Record<FormField, string>;
type FormErrors = Partial<Record<FormField, string>>;

const initialForm: ContactForm = { firstName: '', lastName: '', phone: '', email: '', subject: 'Request a Quote', message: '' };
const inputClass = 'w-full rounded-lg border px-4 py-3 outline-none transition-all focus:border-orange-600 focus:ring-2 focus:ring-orange-500/50';

export function ContactPage() {
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formData, setFormData] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    if (!(name in initialForm)) return;
    const field = name as FormField;
    setFormData((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!formData.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!formData.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required.';
    if (!formData.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Please enter a valid email address.';
    if (!formData.message.trim()) nextErrors.message = 'Message is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setFormStatus('submitting');
    window.setTimeout(() => setFormStatus('success'), 1500);
  };

  const resetForm = () => {
    setFormStatus('idle');
    setFormData(initialForm);
    setErrors({});
  };

  const fieldClass = (field: FormField) => `${inputClass} ${errors[field] ? 'input-error border-red-400' : 'border-slate-300'}`;
  const errorMessage = (field: FormField) => errors[field] ? <p className="error-msg" role="alert">{errors[field]}</p> : null;

  return (
    <PageFade className="min-h-screen bg-slate-50 pb-12 pt-24">
      <PageHero title="Contact Us" description="We're here to help. Reach out to us for quotes, support, or general inquiries." />
      <div className="container mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.section initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">{formStatus === 'success' ? 'Message Sent!' : 'Send us a Message'}</h2>
            {formStatus === 'success' ? (
              <div className="py-12 text-center"><div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600"><CheckCircle size={32} /></div><p className="mb-6 text-slate-600">Thank you for contacting us. We will get back to you within 24 hours.</p><button type="button" onClick={resetForm} className="font-bold text-orange-600 hover:underline">Send another message</button></div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 md:grid-cols-2">
                  <div><label htmlFor="firstName" className="mb-1 block text-sm font-medium text-slate-700">First Name *</label><input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} className={fieldClass('firstName')} />{errorMessage('firstName')}</div>
                  <div><label htmlFor="lastName" className="mb-1 block text-sm font-medium text-slate-700">Last Name *</label><input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} className={fieldClass('lastName')} />{errorMessage('lastName')}</div>
                </div>
                <div><label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">Phone Number *</label><input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+232 76 000 000" autoComplete="tel" aria-invalid={Boolean(errors.phone)} className={fieldClass('phone')} />{errorMessage('phone')}</div>
                <div><label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Email Address *</label><input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" autoComplete="email" aria-invalid={Boolean(errors.email)} className={fieldClass('email')} />{errorMessage('email')}</div>
                <div><label htmlFor="subject" className="mb-1 block text-sm font-medium text-slate-700">Subject</label><select id="subject" name="subject" value={formData.subject} onChange={handleChange} className={`${inputClass} border-slate-300 accent-orange-600`}><option>Request a Quote</option><option>Track a Shipment</option><option>Customer Support</option><option>Other</option></select></div>
                <div><label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">Message *</label><textarea id="message" rows={4} name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" aria-invalid={Boolean(errors.message)} className={`${fieldClass('message')} resize-none`} />{errorMessage('message')}</div>
                <button type="submit" disabled={formStatus === 'submitting'} className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 py-4 font-bold text-white transition-colors hover:bg-orange-700 disabled:bg-orange-400">{formStatus === 'submitting' ? <><span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />Sending...</> : 'Send Message'}</button>
              </form>
            )}
          </motion.section>

          <motion.aside initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-8">
            <section className="rounded-2xl border-l-4 border-orange-500 bg-white p-8 shadow-lg">
              <h2 className="mb-6 text-xl font-bold text-slate-900">Headquarters</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600"><MapPin size={20} /></span><div><h3 className="font-bold text-slate-900">Freetown Office</h3><p className="text-sm text-slate-600">12 Pademba Road<br />Freetown, Sierra Leone</p></div></li>
                <li className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600"><Phone size={20} /></span><div><h3 className="font-bold text-slate-900">Phone Support</h3><p className="text-sm text-slate-600"><a href="tel:+23276000000" className="hover:text-orange-600">+232 76 000 000</a><br /><a href="tel:+23230000000" className="hover:text-orange-600">+232 30 000 000</a></p></div></li>
                <li className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600"><Mail size={20} /></span><div><h3 className="font-bold text-slate-900">Email Us</h3><p className="text-sm text-slate-600"><a href="mailto:info@abugemlogistics.sl" className="hover:text-orange-600">info@abugemlogistics.sl</a><br /><a href="mailto:support@abugemlogistics.sl" className="hover:text-orange-600">support@abugemlogistics.sl</a></p></div></li>
              </ul>
            </section>
            <a href="https://www.google.com/maps/search/12+Pademba+Road+Freetown+Sierra+Leone" target="_blank" rel="noreferrer" className="group relative block h-64 overflow-hidden rounded-2xl bg-slate-200 shadow-lg" aria-label="View Freetown office on Google Maps">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" loading="lazy" alt="Map location preview" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-slate-900/30 transition-colors group-hover:bg-slate-900/20"><span className="flex items-center gap-2 rounded-full bg-white px-6 py-2 text-sm font-bold text-slate-900 shadow-lg"> <MapPin size={16} /> View on Google Maps <ExternalLink size={14} className="text-orange-600" /></span></span>
            </a>
          </motion.aside>
        </div>
      </div>
    </PageFade>
  );
}
