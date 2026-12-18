import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { EditorialReveal } from '../components/MotionPrimitives';

const WHATSAPP_URL =
  'https://wa.me/918797714689?text=Hello%20Artisan%20Bharat%20Exports%2C%20I%20am%20interested%20in%20your%20handcrafted%20products%20and%20would%20like%20to%20discuss%20a%20business%20enquiry.';

const CATEGORIES = [
  'Sohrai Paintings',
  'Khovar Paintings',
  'Handcrafted Products Featuring Sohrai Art',
  'Wider Indian Handicraft Sourcing',
  'Customised / Personal Order',
  'General Business Enquiry',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    country: '',
    phone: '',
    productCategory: CATEGORIES[0],
    estimatedQuantity: '',
    customisation: '',
    message: '',
    website: '', // honeypot spam protection
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const product = searchParams.get('product');
    const category = searchParams.get('category');
    if (category && CATEGORIES.includes(category)) {
      setForm((prev) => ({ ...prev, productCategory: category }));
    }
    if (product) {
      setForm((prev) => ({
        ...prev,
        message: `I would like to enquire about: ${product}.`,
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to send enquiry at this moment.');
      }
      setStatus('success');
      setFeedback(
        data.message ||
          'Thank you for contacting Artisan Bharat Exports. We have received your enquiry and appreciate your interest in our handcrafted collections. Our team will review your requirements and get back to you.'
      );
      setForm({
        fullName: '',
        companyName: '',
        email: '',
        country: '',
        phone: '',
        productCategory: CATEGORIES[0],
        estimatedQuantity: '',
        customisation: '',
        message: '',
        website: '',
      });
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Unable to send your enquiry right now. Please email sale@artisanexports.in directly.'
      );
    }
  };

  return (
    <div className="sohrai-texture-bg bg-[var(--bg-primary)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
            Request a Quote
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Share your sourcing, customisation, sample, or bulk order requirements. Our team
            responds promptly to all international B2B enquiries.
          </p>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 space-y-5 shadow-sm">
              <h2 className="font-editorial text-2xl font-bold text-[var(--brand-blue)]">
                Direct Channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-terracotta)]" />
                  <div>
                    <p className="font-semibold">Sales Enquiries</p>
                    <a href="mailto:sale@artisanexports.in" className="text-[var(--brand-blue)] hover:underline">
                      sale@artisanexports.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-terracotta)]" />
                  <div>
                    <p className="font-semibold">General Enquiries</p>
                    <a href="mailto:info@artisanexports.in" className="text-[var(--brand-blue)] hover:underline">
                      info@artisanexports.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-terracotta)]" />
                  <div>
                    <p className="font-semibold">Customised Orders</p>
                    <a href="mailto:chahat@artisanexports.in" className="text-[var(--brand-blue)] hover:underline">
                      chahat@artisanexports.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-terracotta)]" />
                  <div>
                    <p className="font-semibold">Phone / WhatsApp</p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--brand-blue)] hover:underline"
                    >
                      +91 8797714689
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-terracotta)]" />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-[var(--text-secondary)]">Ranchi, Jharkhand, India.</p>
                  </div>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-sm space-y-5"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    required
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Business Email *
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Country *
                  </label>
                  <input
                    id="country"
                    required
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="productCategory" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Product Category *
                  </label>
                  <select
                    id="productCategory"
                    value={form.productCategory}
                    onChange={(e) => setForm({ ...form, productCategory: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="estimatedQuantity" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Estimated Quantity
                  </label>
                  <input
                    id="estimatedQuantity"
                    type="text"
                    placeholder="e.g., 1 sample piece, 50 units, bulk"
                    value={form.estimatedQuantity}
                    onChange={(e) => setForm({ ...form, estimatedQuantity: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="customisation" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Customisation Requirements
                  </label>
                  <input
                    id="customisation"
                    type="text"
                    placeholder="Dimensions, surface, branding, etc."
                    value={form.customisation}
                    onChange={(e) => setForm({ ...form, customisation: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm focus:border-[var(--brand-blue)] focus:outline-none"
                />
              </div>

              {status === 'success' && (
                <div className="flex items-start gap-2.5 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-700 dark:text-green-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <p>{feedback}</p>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <p>{feedback}</p>
                    <p className="mt-1 text-xs">
                      Direct fallback:{' '}
                      <a href="mailto:sale@artisanexports.in" className="underline font-semibold">
                        sale@artisanexports.in
                      </a>
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] px-8 py-3.5 text-sm font-semibold text-[#F7F4ED] shadow-md transition-all hover:bg-[var(--brand-blue-hover)] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'loading' ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
