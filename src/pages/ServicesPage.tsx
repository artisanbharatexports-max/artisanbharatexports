import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Users,
  Sliders,
  ShieldCheck,
  Globe2,
  PackageOpen,
} from 'lucide-react';
import { EditorialReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

const SERVICES = [
  {
    icon: Compass,
    title: 'Handicraft Sourcing',
    desc: 'Beyond Sohrai and Khovar paintings, we support international buyers in sourcing authentic Indian handicrafts across Indian textiles, home décor, wooden handicrafts, regional crafts, and traditional handcrafted products.',
  },
  {
    icon: Users,
    title: 'Artisan & Production Coordination',
    desc: 'We act as your primary business partner—coordinating sourcing, production timelines, and order management directly with artisans and production partners so you never have to manage multiple suppliers.',
  },
  {
    icon: Sliders,
    title: 'Product Customisation',
    desc: 'Discuss custom dimensions, artwork surfaces (handmade paper, canvas, cloth, wood), bespoke product specifications, and bulk sourcing tailored to your market.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Inspection',
    desc: 'Our own team carries out quality inspections before dispatch to verify craftsmanship, finishing, and adherence to your agreed specifications.',
  },
  {
    icon: Globe2,
    title: 'International Export Coordination',
    desc: 'We coordinate export and shipping arrangements according to each buyer’s requirements and mutually agreed order terms.',
  },
  {
    icon: PackageOpen,
    title: 'Flexible Order Support',
    desc: 'We welcome enquiries for single pieces, evaluation samples, and bulk orders—supporting boutique buyers, galleries, and large importers alike.',
  },
];

export function ServicesPage() {
  return (
    <div className="sohrai-texture-bg bg-[var(--bg-primary)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
            B2B Sourcing &amp; Export Partner
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold sm:text-5xl">Our Services</h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Artisan Bharat Exports provides end-to-end B2B coordination for international buyers
            seeking authentic Indian handcrafted products—from initial sampling to quality
            inspection and export dispatch.
          </p>
        </EditorialReveal>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem
                key={service.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-7 shadow-sm transition-all hover:border-[var(--brand-blue)]/40 hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-blue)]/10 text-[var(--brand-blue)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-editorial text-2xl font-bold">{service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.desc}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <EditorialReveal className="mt-16 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-8 sm:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              Your Primary Partner in India
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[var(--brand-blue)]">
              How Our Export &amp; Sourcing Agency Works
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              International buyers communicate directly with Artisan Bharat Exports rather than
              having to coordinate individually with artisans or regional suppliers. We manage the
              entire workflow on the ground in India—protecting your timelines, quality standards,
              and confidentiality.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                step: '01',
                title: 'Requirement & Sampling',
                text: 'Share your target category, dimensions, or sample request—single pieces or bulk.',
              },
              {
                step: '02',
                title: 'Artisan Coordination',
                text: 'We match your order with skilled artisans and coordinate production schedules.',
              },
              {
                step: '03',
                title: 'Customisation',
                text: 'Discuss custom surfaces, dimensions, or bespoke specifications for your market.',
              },
              {
                step: '04',
                title: 'Quality Inspection',
                text: 'Our own team inspects every piece before dispatch for consistency and finish.',
              },
              {
                step: '05',
                title: 'Export Coordination',
                text: 'We coordinate export and shipping arrangements according to mutually agreed terms.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5"
              >
                <span className="font-editorial text-2xl font-bold text-[var(--accent-terracotta)]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-editorial text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </EditorialReveal>

        <EditorialReveal className="mt-12 rounded-2xl bg-[var(--brand-blue)] p-8 sm:p-12 text-[#F7F4ED] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-editorial text-3xl font-bold">Ready to Discuss Your Sourcing Needs?</h2>
            <p className="mt-2 text-sm text-[#EDE5D8] max-w-xl">
              Share your product category, customisation ideas, or sample requirements with our team.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F7F4ED] px-7 py-3.5 text-sm font-bold text-[#244A87] shadow-md hover:scale-105 transition-transform"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </EditorialReveal>
      </div>
    </div>
  );
}
