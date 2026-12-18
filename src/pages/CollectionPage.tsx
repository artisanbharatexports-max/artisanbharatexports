import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, X, Ruler } from 'lucide-react';
import {
  SOHRAI_PAINTINGS,
  KHOVAR_PAINTINGS,
  HANDCRAFTED_PRODUCTS,
  type ProductItem,
} from '../data/collectionData';
import {
  EditorialReveal,
  StaggerGrid,
  StaggerItem,
  SohraiDivider,
} from '../components/MotionPrimitives';

function PaintingSizeNote({ title }: { title: string }) {
  return (
    <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <Ruler className="h-5 w-5 mt-1 shrink-0 text-[var(--accent-terracotta)]" />
        <div>
          <h3 className="font-editorial text-2xl font-bold text-[var(--brand-blue)]">{title}</h3>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm font-medium text-[var(--text-primary)]">
            <li className="rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 border border-[var(--border-subtle)]">
              Small: 15 &times; 11 inches
            </li>
            <li className="rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 border border-[var(--border-subtle)]">
              Medium: 22 &times; 15 inches
            </li>
            <li className="rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 border border-[var(--border-subtle)]">
              Large: 30 &times; 22 inches
            </li>
            <li className="rounded-lg bg-[var(--bg-primary)] px-4 py-2.5 border border-[var(--border-subtle)]">
              Custom sizes available on request
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            Traditional paintings are primarily available on handmade paper. Customisation can also
            be discussed for canvas, cloth, wood and other suitable surfaces.
          </p>
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  item,
  onSelect,
}: {
  item: ProductItem;
  onSelect: (item: ProductItem) => void;
}) {
  return (
    <StaggerItem>
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-secondary)] cursor-pointer text-left"
        >
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
          />
        </button>
        <div className="flex flex-1 flex-col p-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            {item.category}
          </span>
          <h3 className="mt-1 font-editorial text-xl font-bold text-[var(--text-primary)]">
            {item.name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.description}
          </p>
          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <button
              type="button"
              onClick={() => onSelect(item)}
              className="text-xs font-semibold text-[var(--brand-blue)] hover:underline cursor-pointer"
            >
              View Details
            </button>
            <Link
              to={`/contact?product=${encodeURIComponent(item.name)}&category=${encodeURIComponent(item.category)}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)] hover:underline"
            >
              <span>Enquire About This Product</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </StaggerItem>
  );
}

export function CollectionPage() {
  const [selected, setSelected] = useState<ProductItem | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'sohrai' | 'handcrafted' | 'khovar'>('all');

  const openModal = (item: ProductItem) => {
    setSelected(item);
    setActiveImage(item.image);
  };

  return (
    <div className="sohrai-texture-bg bg-[var(--bg-primary)] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              B2B Product &amp; Artwork Portfolio
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-bold sm:text-5xl">Our Collection</h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Explore authentic Sohrai paintings, monochrome Khovar artworks, and handcrafted
              products featuring Sohrai art. Single-piece enquiries, samples, and bulk orders are
              welcomed.
            </p>
          </div>
          <a
            href="/assets/catalogue/Sohrai-Catalogue.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Artisan-Bharat-Exports-Sohrai-Catalogue.pdf"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-semibold text-[#F7F4ED] shadow-sm hover:bg-[var(--brand-blue-hover)] transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download Catalogue PDF</span>
          </a>
        </EditorialReveal>

        {/* 3 Category Filter Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {[
            { id: 'sohrai', label: '1. Sohrai Paintings' },
            { id: 'handcrafted', label: '2. Handcrafted Products Featuring Sohrai Art' },
            { id: 'khovar', label: '3. Khovar Paintings' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() =>
                setActiveCategory((prev) =>
                  prev === btn.id ? 'all' : (btn.id as 'sohrai' | 'handcrafted' | 'khovar')
                )
              }
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all cursor-pointer border ${
                activeCategory === btn.id
                  ? 'bg-[var(--brand-blue)] text-[#F7F4ED] border-[var(--brand-blue)] shadow-md'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--brand-blue)]'
              }`}
            >
              {btn.label}
            </button>
          ))}
          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--accent-terracotta)] hover:underline cursor-pointer"
            >
              Show All Categories
            </button>
          )}
        </div>

        {/* CATEGORY 1: SOHRAI PAINTINGS */}
        {(activeCategory === 'all' || activeCategory === 'sohrai') && (
        <section id="sohrai" className="mt-12 scroll-mt-24">
          <EditorialReveal>
            <h2 className="font-editorial text-3xl font-bold text-[var(--brand-blue)] sm:text-4xl">
              Sohrai Paintings
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Coloured traditional paintings celebrating harvest, wildlife, and nature in natural earth tones.
            </p>
          </EditorialReveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOHRAI_PAINTINGS.map((item) => (
              <ProductCard key={item.id} item={item} onSelect={openModal} />
            ))}
          </StaggerGrid>

          <PaintingSizeNote title="Sohrai Painting Sizes & Customisation" />
        </section>
        )}

        {activeCategory === 'all' && <SohraiDivider className="my-16" />}

        {/* CATEGORY 2: HANDCRAFTED PRODUCTS */}
        {(activeCategory === 'all' || activeCategory === 'handcrafted') && (
        <section id="handcrafted" className="mt-12 scroll-mt-24">
          <EditorialReveal>
            <h2 className="font-editorial text-3xl font-bold text-[var(--brand-blue)] sm:text-4xl">
              Handcrafted Products Featuring Sohrai Art
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Tote bags, pouches, wooden coasters, and lifestyle accessories crafted for global retail and gifting.
            </p>
          </EditorialReveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HANDCRAFTED_PRODUCTS.map((item) => (
              <ProductCard key={item.id} item={item} onSelect={openModal} />
            ))}
          </StaggerGrid>
        </section>
        )}

        {activeCategory === 'all' && <SohraiDivider className="my-16" />}

        {/* CATEGORY 3: KHOVAR PAINTINGS */}
        {(activeCategory === 'all' || activeCategory === 'khovar') && (
        <section id="khovar" className="mt-12 scroll-mt-24">
          <EditorialReveal>
            <h2 className="font-editorial text-3xl font-bold text-[var(--brand-blue)] sm:text-4xl">
              Khovar Paintings
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Traditional black-and-white monochrome artworks rooted in Hazaribagh wedding wall traditions.
            </p>
          </EditorialReveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KHOVAR_PAINTINGS.map((item) => (
              <ProductCard key={item.id} item={item} onSelect={openModal} />
            ))}
          </StaggerGrid>

          <PaintingSizeNote title="Khovar Painting Sizes & Customisation" />
        </section>
        )}
      </div>

      {/* Product Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  <img
                    src={activeImage}
                    alt={selected.name}
                    className="h-full w-full object-contain p-2"
                  />
                </div>
                {selected.gallery && selected.gallery.length > 0 && (
                  <div className="mt-3 flex gap-2">
                    {[selected.image, ...selected.gallery].map((imgUrl) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveImage(imgUrl)}
                        className={`h-16 w-16 overflow-hidden rounded-lg border-2 cursor-pointer ${
                          activeImage === imgUrl
                            ? 'border-[var(--brand-blue)]'
                            : 'border-[var(--border-subtle)]'
                        }`}
                      >
                        <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
                    {selected.category}
                  </span>
                  <h3 id="modal-title" className="mt-1 font-editorial text-2xl font-bold">
                    {selected.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {selected.description}
                  </p>
                  {selected.surface && (
                    <div className="mt-4 text-xs">
                      <span className="font-semibold text-[var(--text-primary)]">Surface: </span>
                      <span className="text-[var(--text-secondary)]">{selected.surface}</span>
                    </div>
                  )}
                  <div className="mt-2 text-xs">
                    <span className="font-semibold text-[var(--text-primary)]">Customisation: </span>
                    <span className="text-[var(--text-secondary)]">{selected.customisation}</span>
                  </div>
                </div>

                <Link
                  to={`/contact?product=${encodeURIComponent(selected.name)}&category=${encodeURIComponent(selected.category)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-semibold text-[#F7F4ED] hover:bg-[var(--brand-blue-hover)] transition-colors"
                >
                  <span>Enquire About This Product</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
