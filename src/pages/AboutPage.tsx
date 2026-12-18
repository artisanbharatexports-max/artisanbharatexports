import { Link } from 'react-router-dom';
import { Linkedin, ArrowRight, Target, Eye } from 'lucide-react';
import { EditorialReveal, MaskedImageReveal, SohraiDivider } from '../components/MotionPrimitives';

export function AboutPage() {
  return (
    <div className="mudwall-texture-bg bg-[var(--bg-primary)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
            Who We Are
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold sm:text-5xl">
            About Artisan Bharat Exports
          </h1>
        </EditorialReveal>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <EditorialReveal className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
            <p>
              Artisan Bharat Exports is an Indian handicraft export and sourcing company committed
              to bringing authentic Indian craftsmanship to international markets.
            </p>
            <p>
              With a strong focus on Sohrai and Khovar paintings from Jharkhand, we connect
              traditional artistic heritage with global buyers while supporting the artisans and
              skills that preserve these traditions.
            </p>
            <p>
              Beyond our specialised collections, we also support international buyers in sourcing
              a wider range of Indian handicrafts. We act as your primary business partner—coordinating
              sourcing, production, quality inspection, and export logistics.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-blue)]/10 text-[var(--brand-blue)]">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="mt-3 font-editorial text-xl font-bold">Our Mission</h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  To connect traditional Indian craftsmanship with international markets through
                  dependable sourcing, thoughtful coordination and quality-focused service.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]">
                  <Eye className="h-5 w-5" />
                </div>
                <h2 className="mt-3 font-editorial text-xl font-bold">Our Vision</h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  To create global recognition for India&apos;s traditional and tribal art while
                  contributing to meaningful opportunities for artisan communities.
                </p>
              </div>
            </div>
          </EditorialReveal>

          {/* Founder Profile */}
          <div className="lg:col-span-5">
            <MaskedImageReveal className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-md">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[var(--bg-secondary)]">
                <img
                  src="/assets/founder/chahat-kumar-gupta.jpg"
                  alt="Chahat Kumar Gupta, Founder and CEO of Artisan Bharat Exports"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-6">
                <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                  Chahat Kumar Gupta
                </h2>
                <p className="text-sm font-semibold text-[var(--accent-terracotta)]">
                  Founder &amp; CEO
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Bachelor of Business Administration (BBA), Dr. Shyama Prasad Mukherjee University,
                  Ranchi
                </p>
                <blockquote className="mt-4 border-l-2 border-[var(--brand-blue)] pl-4 text-sm italic leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;To bring India&apos;s rich artistic traditions to the global stage, create
                  international recognition for tribal art and build meaningful opportunities for the
                  artisans who preserve it.&rdquo;
                </blockquote>
                <div className="mt-5">
                  <a
                    href="https://www.linkedin.com/in/chahat-gupta-6376a9218/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect with Chahat Kumar Gupta on LinkedIn"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] px-5 py-2.5 text-xs font-semibold text-[#F7F4ED] transition-all hover:bg-[var(--brand-blue-hover)]"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
            </MaskedImageReveal>
          </div>
        </div>

        <SohraiDivider className="my-16" />

        <EditorialReveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-editorial text-3xl font-bold">Partner With Us</h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Based in Ranchi, Jharkhand, India, we work with international buyers, galleries, and
            retailers worldwide.
          </p>
          <div className="mt-6">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-7 py-3.5 text-sm font-semibold text-[#F7F4ED] hover:opacity-90 transition-opacity"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </EditorialReveal>
      </div>
    </div>
  );
}
