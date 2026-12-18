import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Sparkles,
  Globe2,
  Layers,
  Users,
  PackageCheck,
} from 'lucide-react';
import {
  EditorialReveal,
  MaskedImageReveal,
  ParallaxFrame,
  StaggerGrid,
  StaggerItem,
  SohraiDivider,
} from '../components/MotionPrimitives';

const WHY_WORK_WITH_US = [
  {
    icon: Users,
    title: 'Direct Business Coordination',
    desc: 'Communicate with Artisan Bharat Exports as your single primary partner—no need to coordinate individually with multiple artisans or suppliers.',
  },
  {
    icon: Layers,
    title: 'Artisan & Production Coordination',
    desc: 'We coordinate sourcing, production schedules, and order management carefully across traditional artisan communities.',
  },
  {
    icon: ShieldCheck,
    title: "Our Team's Quality Inspection",
    desc: 'Every piece undergoes dedicated quality inspection by our team before dispatch to ensure consistency and export readiness.',
  },
  {
    icon: Sparkles,
    title: 'Customisation Options',
    desc: 'Discuss custom dimensions, artwork surfaces (handmade paper, canvas, cloth, wood), and bespoke product specifications.',
  },
  {
    icon: PackageCheck,
    title: 'Single-Piece & Bulk Order Support',
    desc: 'We welcome sample enquiries, single-piece orders, and full-scale bulk export requirements with no rigid minimum barriers.',
  },
  {
    icon: Globe2,
    title: 'International Export Coordination',
    desc: 'We coordinate export and shipping arrangements according to each buyer’s requirements and mutually agreed order terms.',
  },
];

export function HomePage() {
  const reduce = useReducedMotion();

  return (
    <div className="overflow-hidden">
      {/* A. HERO SECTION */}
      <section className="relative sohrai-texture-bg bg-[var(--bg-primary)] pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={reduce ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-terracotta)]/30 bg-[var(--bg-secondary)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-terracotta)]"
              >
                <span>Handcrafted Heritage, Global Appeal.</span>
              </motion.div>

              <motion.h1
                initial={reduce ? undefined : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1 }}
                className="font-editorial text-4xl font-bold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
              >
                Indian Handcrafted Heritage.{' '}
                <span className="text-[var(--brand-blue)]">Prepared for Global Markets.</span>
              </motion.h1>

              <motion.p
                initial={reduce ? undefined : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              >
                Discover authentic Sohrai and Khovar paintings and thoughtfully handcrafted products
                from India. We connect traditional craftsmanship with international buyers through
                reliable sourcing, careful quality control and export coordination.
              </motion.p>

              <motion.div
                initial={reduce ? undefined : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/collection"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] px-7 py-3.5 text-sm font-semibold text-[#F7F4ED] shadow-md transition-all hover:bg-[var(--brand-blue-hover)]"
                >
                  <span>Explore Our Collection</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-blue)] px-7 py-3.5 text-sm font-semibold text-[var(--brand-blue)] transition-all hover:bg-[var(--brand-blue)] hover:text-[#F7F4ED]"
                >
                  <span>Request a Quote</span>
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <ParallaxFrame offset={24}>
                <MaskedImageReveal delay={0.15} className="relative">
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-xl">
                    <img
                      src="/assets/artisans/artisan-10.jpg"
                      alt="Master Sohrai artisan seated before her hand-painted mud-wall mural in Jharkhand"
                      className="h-[380px] sm:h-[460px] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-[var(--text-secondary)] px-1">
                    <span>Traditional Sohrai Wall Mural, Jharkhand</span>
                    <span className="font-semibold text-[var(--accent-terracotta)]">Natural Earth Pigments</span>
                  </div>
                </MaskedImageReveal>
              </ParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      {/* B. STRONG USP SECTION */}
      <section className="relative bg-[var(--brand-blue)] py-20 text-[#F7F4ED]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <EditorialReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B69A68] mb-4">
              Our Core Philosophy
            </p>
            <h2 className="font-editorial text-3xl font-bold tracking-wide sm:text-5xl lg:text-6xl leading-tight">
              EVERY PIECE, MADE BY HAND.
              <br />
              EVERY DETAIL, MADE WITH PATIENCE.
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#EDE5D8] sm:text-lg">
              Not mass-produced. Not made in a hurry. Every handcrafted piece represents time,
              skill, patience and a tradition of making that deserves to be valued.
            </p>
          </EditorialReveal>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left">
            {[
              {
                title: 'Natural Earth Colours',
                text: 'Crafted using traditional earth pigments—red, black, yellow, and white—drawn from natural local materials.',
              },
              {
                title: 'Handmade, Not Mass-Produced',
                text: 'Each artwork and handcrafted product carries the unmistakable character of human touch and traditional skill.',
              },
              {
                title: 'Traditional Techniques',
                text: 'Rooted in generational knowledge—using chewing-twig brushes, cloth rags, and comb-scratching methods.',
              },
              {
                title: 'Coordinated Quality',
                text: 'Our team coordinates production and inspects every piece before dispatch for international buyers.',
              },
            ].map((item) => (
              <StaggerItem
                key={item.title}
                className="rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
              >
                <h3 className="font-editorial text-xl font-semibold text-[#B69A68] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#EDE5D8]">{item.text}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* C. THE HANDS BEHIND THE HERITAGE */}
      <section className="mudwall-texture-bg bg-[var(--bg-primary)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              Living Tradition
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold sm:text-4xl lg:text-5xl">
              The Hands Behind the Heritage
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              From village mud walls in Hazaribagh to national recognition and international
              collections, Sohrai and Khovar art represent living cultural knowledge.
            </p>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 items-center">
            <MaskedImageReveal>
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-md">
                <img
                  src="/assets/events/rashtrapati-bhavan-art-camp.jpg"
                  alt="Artisan honoured at national art camp with the President of India"
                  className="h-[340px] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[var(--text-secondary)]">
                National recognition of traditional artistry during the October 2024 residential art camp.
              </p>
            </MaskedImageReveal>

            <EditorialReveal delay={0.1} className="space-y-6">
              <div>
                <h3 className="font-editorial text-2xl font-bold text-[var(--brand-blue)]">
                  A Tradition Passed Through Generations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Historically practised by women during harvest festivals and weddings, Sohrai and
                  Khovar painting embody community memory, natural pigment mastery, and symbolic
                  storytelling.
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-2xl font-bold text-[var(--brand-blue)]">
                  From Traditional Craft to Global Markets
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Artisan Bharat Exports bridges this heritage with international galleries,
                  boutiques, and B2B buyers—handling sourcing, quality inspection, and export
                  coordination.
                </p>
              </div>
              <Link
                to="/story"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-terracotta)] hover:underline"
              >
                <span>Read The Sohrai &amp; Khovar Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </EditorialReveal>
          </div>

          {/* Automatic Sliding Artisan & Craftsmanship Gallery */}
          <div className="mt-14 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-6">
            <motion.div
              className="flex gap-6 px-4"
              animate={reduce ? undefined : { x: ['0%', '-50%'] }}
              transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
              style={{ width: 'max-content' }}
            >
              {[
                ...[
                  { src: '/assets/artisans/artisan-01.webp', caption: 'Artisan Hand-Painting Sohrai Motif' },
                  { src: '/assets/artisans/artisan-02.jpg', caption: 'Sohrai Wall Mural in Progress' },
                  { src: '/assets/artisans/artisan-03.jpg', caption: 'Artisans Presenting Traditional Scroll' },
                  { src: '/assets/artisans/artisan-04.jpg', caption: 'Artisan Showcasing Sohrai Artwork' },
                  { src: '/assets/artisans/artisan-05.jpg', caption: 'National Art Camp Recognition, Oct 2024' },
                  { src: '/assets/artisans/artisan-06.jpg', caption: 'Traditional Khovar Mud-Wall Mural' },
                  { src: '/assets/artisans/artisan-07.jpg', caption: 'Monochrome Khovar Village Wall Art' },
                  { src: '/assets/artisans/artisan-08.jpg', caption: 'Artisan Painting Bird Motif with Natural Pigments' },
                  { src: '/assets/artisans/artisan-09.jpg', caption: 'Women Artisans Creating Mud-Wall Mural' },
                  { src: '/assets/artisans/artisan-10.jpg', caption: 'Master Artisan with Traditional Sohrai Mural' },
                ],
                ...[
                  { src: '/assets/artisans/artisan-01.webp', caption: 'Artisan Hand-Painting Sohrai Motif' },
                  { src: '/assets/artisans/artisan-02.jpg', caption: 'Sohrai Wall Mural in Progress' },
                  { src: '/assets/artisans/artisan-03.jpg', caption: 'Artisans Presenting Traditional Scroll' },
                  { src: '/assets/artisans/artisan-04.jpg', caption: 'Artisan Showcasing Sohrai Artwork' },
                  { src: '/assets/artisans/artisan-05.jpg', caption: 'National Art Camp Recognition, Oct 2024' },
                  { src: '/assets/artisans/artisan-06.jpg', caption: 'Traditional Khovar Mud-Wall Mural' },
                  { src: '/assets/artisans/artisan-07.jpg', caption: 'Monochrome Khovar Village Wall Art' },
                  { src: '/assets/artisans/artisan-08.jpg', caption: 'Artisan Painting Bird Motif with Natural Pigments' },
                  { src: '/assets/artisans/artisan-09.jpg', caption: 'Women Artisans Creating Mud-Wall Mural' },
                  { src: '/assets/artisans/artisan-10.jpg', caption: 'Master Artisan with Traditional Sohrai Mural' },
                ],
              ].map((slide, idx) => (
                <div
                  key={`${slide.src}-${idx}`}
                  className="w-64 sm:w-72 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-sm"
                >
                  <img
                    src={slide.src}
                    alt={slide.caption}
                    loading="lazy"
                    className="h-48 w-full object-cover"
                  />
                  <p className="p-3 text-xs font-medium text-[var(--text-secondary)]">
                    {slide.caption}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <SohraiDivider />

      {/* D. FEATURED COLLECTIONS */}
      <section className="bg-[var(--bg-secondary)]/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
                Curated B2B Portfolio
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold sm:text-4xl">
                Featured Collections
              </h2>
            </div>
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-blue)] hover:underline"
            >
              <span>View Full Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </EditorialReveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: 'Sohrai Paintings',
                desc: 'Vibrant earth-pigment artworks celebrating harvest, wildlife, and nature on handmade paper and canvas.',
                img: '/assets/sohrai/sohrai-final-01.jpg',
                link: '/collection#sohrai',
              },
              {
                title: 'Khovar Paintings',
                desc: 'Distinctive monochrome black-and-white artworks rooted in traditional wedding wall art.',
                img: '/assets/khovar/khovar-final-01.jpg',
                link: '/collection#khovar',
              },
              {
                title: 'Handcrafted Products Featuring Sohrai Art',
                desc: 'Tote bags, pouches, wooden coasters, and lifestyle accessories adorned with authentic Sohrai motifs.',
                img: '/assets/accessories/sohrai-peacock-canvas-tote.jpg',
                link: '/collection#handcrafted',
              },
            ].map((cat) => (
              <StaggerItem key={cat.title}>
                <Link
                  to={cat.link}
                  className="group block overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-secondary)]">
                    <img
                      src={cat.img}
                      alt={cat.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-blue)] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cat.desc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-terracotta)]">
                      Explore Category <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* E. WHY WORK WITH US */}
      <section className="sohrai-texture-bg bg-[var(--bg-primary)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              International B2B Reliability
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold sm:text-4xl">
              Why Work With Us?
            </h2>
          </EditorialReveal>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_WORK_WITH_US.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-sm transition-all hover:border-[var(--brand-blue)]/40 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-blue)]/10 text-[var(--brand-blue)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-editorial text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* H. CATALOGUE CTA */}
      <section className="bg-[var(--bg-secondary)] py-16 border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              Product Catalogue
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-bold">
              Explore Our Official Artwork Catalogue
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-xl">
              Download our complete Sohrai &amp; Khovar painting catalogue PDF to review available
              compositions for your market.
            </p>
          </div>
          <a
            href="/assets/catalogue/Sohrai-Catalogue.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Artisan-Bharat-Exports-Sohrai-Catalogue.pdf"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[var(--accent-terracotta)] px-7 py-3.5 text-sm font-semibold text-[#F7F4ED] shadow-md transition-all hover:opacity-90"
          >
            <Download className="h-4 w-4" />
            <span>Download Our Catalogue</span>
          </a>
        </div>
      </section>

      {/* I. FINAL HOMEPAGE CTA */}
      <section className="bg-[var(--brand-blue)] py-20 text-[#F7F4ED] text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <EditorialReveal>
            <h2 className="font-editorial text-3xl font-bold sm:text-5xl">
              Looking for Authentic Indian Handcrafted Products?
            </h2>
            <p className="mt-4 text-base text-[#EDE5D8] sm:text-lg">
              Let&apos;s discuss your sourcing requirements and find the right handcrafted
              solutions for your market.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F4ED] px-8 py-4 text-sm font-bold text-[#244A87] shadow-lg transition-transform hover:scale-105"
              >
                <span>Discuss Your Requirement</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
