import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  EditorialReveal,
  MaskedImageReveal,
  SohraiDivider,
} from '../components/MotionPrimitives';

export function StoryPage() {
  return (
    <article className="sohrai-texture-bg bg-[var(--bg-primary)] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-terracotta)]">
            Living Cultural Heritage of Jharkhand
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            The Sohrai &amp; Khovar Story
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            In the Hazaribagh region of Jharkhand, mud walls become seasonal canvases of memory,
            gratitude, and community life. Sohrai and Khovar are living artistic traditions shaped
            by natural earth pigments, generational knowledge, and deep reverence for nature.
          </p>
        </EditorialReveal>

        <MaskedImageReveal className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-lg">
            <img
              src="/assets/artisans/sohrai-mud-wall-mural.jpg"
              alt="Traditional Sohrai mural painted on an exterior wall in Jharkhand"
              className="h-[360px] sm:h-[440px] w-full object-cover"
            />
          </div>
          <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
            Traditional Sohrai wall painting featuring cattle, birds, and botanical motifs.
          </p>
        </MaskedImageReveal>

        <SohraiDivider className="my-14" />

        {/* SECTION A: SOHRAI PAINTING */}
        <section className="space-y-8">
          <EditorialReveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-blue)]">
              Section I
            </span>
            <h2 className="mt-1 font-editorial text-3xl font-bold sm:text-4xl">
              Sohrai Painting: Harvest, Nature &amp; Earth Pigments
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            <EditorialReveal className="md:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                Origins &amp; Cultural Setting
              </h3>
              <p>
                Originating in the rural communities of the Hazaribagh region of Jharkhand, Sohrai
                is closely associated with the Sohrai harvest festival. Following the monsoon and
                harvest, families repair and plaster the mud walls of their homes before adorning
                them with celebratory murals honouring cattle, agriculture, and the natural world.
              </p>

              <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)] pt-2">
                Women &amp; Generational Knowledge
              </h3>
              <p>
                Historically, women have been the primary custodians of Sohrai painting, passing
                motifs, rhythm, and pigment knowledge from mother to daughter within families and
                villages. Today, this living tradition continues across generations, with broader
                community participation helping carry the art onto handmade paper and canvas.
              </p>
            </EditorialReveal>

            <MaskedImageReveal className="md:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src="/assets/sohrai/sohrai-final-04.jpg"
                  alt="Sohrai painting with horned cattle herd in natural earth pigments"
                  className="w-full object-contain p-2"
                />
              </div>
            </MaskedImageReveal>
          </div>

          {/* Four Traditional Colours */}
          <EditorialReveal className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-6 sm:p-8">
            <h3 className="font-editorial text-2xl font-bold text-[var(--brand-blue)]">
              The Four Traditional Colours
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Traditional Sohrai painting relies on locally available natural earth pigments:
            </p>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: 'Red', swatch: 'bg-[#A63A2B]', note: 'Warm earth red' },
                { name: 'Black', swatch: 'bg-[#222326]', note: 'Deep mineral black' },
                { name: 'Yellow', swatch: 'bg-[#C8963E]', note: 'Natural ochre yellow' },
                { name: 'White', swatch: 'bg-[#F2EFE9] border border-black/15', note: 'Bright kaolin white' },
              ].map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl bg-[var(--bg-primary)] p-4 border border-[var(--border-subtle)]"
                >
                  <div className={`h-8 w-full rounded-md ${c.swatch}`} />
                  <p className="mt-2.5 font-editorial text-lg font-bold">{c.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{c.note}</p>
                </div>
              ))}
            </div>
          </EditorialReveal>

          <EditorialReveal className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              Motifs, Techniques &amp; Living Tradition
            </h3>
            <p>
              Sohrai compositions are rich with animals, birds, trees, plants, fertility-related
              motifs, and geometric borders. Artisans prepare mud walls, mix natural pigments, apply
              base coats using cloth rags, and paint intricate hand-drawn motifs using traditional
              chewing-twig brushes. While retaining its cultural meaning, Sohrai continues to evolve
              as a living art form on paper, canvas, and handcrafted lifestyle objects.
            </p>
          </EditorialReveal>
        </section>

        <SohraiDivider className="my-14" />

        {/* SECTION B: KHOVAR PAINTING */}
        <section className="space-y-8">
          <EditorialReveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-blue)]">
              Section II
            </span>
            <h2 className="mt-1 font-editorial text-3xl font-bold sm:text-4xl">
              Khovar Painting: Monochrome Wedding Art
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            <MaskedImageReveal className="md:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src="/assets/khovar/khovar-final-02.jpg"
                  alt="Monochrome black and white Khovar painting of elephant and calf"
                  className="w-full object-contain p-2"
                />
              </div>
            </MaskedImageReveal>

            <EditorialReveal className="md:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                Cultural Background &amp; Women&apos;s Role
              </h3>
              <p>
                Also rooted in the Hazaribagh region of Jharkhand, Khovar is traditionally
                associated with wedding customs—used to decorate wedding rooms and walls to bless
                marriage, family, and fertility. Like Sohrai, Khovar was historically led by women
                and transmitted from mother to daughter, with wider participation continuing the
                practice today.
              </p>

              <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)] pt-2">
                Palette, Comb-Like Tools &amp; Scratching Technique
              </h3>
              <p>
                Khovar is celebrated for its striking black-and-white palette derived from natural
                materials. Artisans use comb-like tools and scratching-and-revealing techniques—cutting
                through a light upper layer to reveal the dark ground beneath—to create nature-inspired
                motifs, fertility symbolism, and rhythmic geometric patterns.
              </p>
            </EditorialReveal>
          </div>
        </section>

        <SohraiDivider className="my-14" />

        {/* SECTION C: ISKO ROCK ART */}
        <section className="space-y-4">
          <EditorialReveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-blue)]">
              Section III
            </span>
            <h2 className="mt-1 font-editorial text-3xl font-bold sm:text-4xl">
              Isko Rock Art Site, Hazaribagh
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              The Isko rock art site in Hazaribagh holds significant archaeological interest, brought
              to wider attention through the work of researcher and conservationist Bulu Imam
              following its reported discovery in 1991. The ancient rock shelters feature early
              artistic expressions that have drawn cultural interest for visual parallels with
              certain regional painting motifs. While these visual resonances are deeply valued in
              cultural discourse, archaeological evidence is distinct from direct historical proof
              of linear descent.
            </p>
          </EditorialReveal>
        </section>

        <SohraiDivider className="my-14" />

        {/* SECTION D & E: GI RECOGNITION & CULTURAL PRESERVATION */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <EditorialReveal className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              Geographical Indication
            </span>
            <h2 className="mt-2 font-editorial text-2xl font-bold">
              GI Recognition for Sohrai–Khovar
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Sohrai–Khovar painting of Jharkhand has received Geographical Indication (GI)
              recognition, acknowledging its distinct regional origin, traditional knowledge, and
              cultural identity within Jharkhand.
            </p>
          </EditorialReveal>

          <EditorialReveal className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-terracotta)]">
              Preserving Living Craft
            </span>
            <h2 className="mt-2 font-editorial text-2xl font-bold">
              Cultural Preservation &amp; Global Reach
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Preserving traditional techniques, natural pigment mastery, and generational skill
              requires sustainable appreciation. By connecting authentic works with international
              buyers, Artisan Bharat Exports helps ensure these traditions thrive.
            </p>
          </EditorialReveal>
        </section>

        <div className="mt-14 text-center">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-blue)] px-8 py-3.5 text-sm font-semibold text-[#F7F4ED] hover:bg-[var(--brand-blue-hover)] transition-colors"
          >
            <span>Explore Authentic Sohrai &amp; Khovar Works</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
