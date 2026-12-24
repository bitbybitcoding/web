import { ButtonLink, Container, PageHeader, Section } from '../components/ui';
import { mainPartner, keyPartners, supportingPartners, governmentPartners } from '../data/partners';
import type { Partner } from '../data/partners';
import { cn } from '../lib/utils';

/** Pixel size of each logo file, and a zoom for files with a wide white margin. */
const logos: Record<string, { width: number; height: number; zoom?: string }> = {
  '/assets/bagus_together.webp': { width: 600, height: 199 },
  '/assets/sgpo.webp': { width: 200, height: 200, zoom: 'scale-[1.6]' },
  '/assets/scape.webp': { width: 600, height: 151 },
  '/assets/educado.webp': { width: 225, height: 225 },
  '/assets/vjc.webp': { width: 564, height: 600 },
  '/assets/stickem.webp': { width: 200, height: 200 },
  '/assets/csm_academy.webp': { width: 247, height: 204 },
  '/assets/soristic.webp': { width: 200, height: 200 },
  '/assets/wework.webp': { width: 600, height: 218 },
  '/assets/dibs.webp': { width: 427, height: 600 },
  '/assets/clubrainbow.webp': { width: 316, height: 223 },
  '/assets/sgsocialsupport.webp': { width: 600, height: 600 },
  '/assets/changemakersguild.webp': { width: 600, height: 528 },
  '/assets/ismaili.webp': { width: 200, height: 200, zoom: 'scale-[1.25]' },
  '/assets/hwah.webp': { width: 600, height: 214 },
  '/assets/bv_zone_d_rn.webp': { width: 446, height: 448 },
  '/assets/nvpc.webp': { width: 600, height: 223 },
  '/assets/temasek_foundation.webp': { width: 600, height: 174 },
  '/assets/tote_board.webp': { width: 500, height: 500, zoom: 'scale-[1.45]' },
  '/assets/MCCY_profile.webp': { width: 225, height: 225, zoom: 'scale-[2]' },
  '/assets/msf.webp': { width: 223, height: 222, zoom: 'scale-[1.2]' },
  '/assets/pa_logo.webp': { width: 500, height: 500 },
};

function Logo({ partner, className }: { partner: Partner; className?: string }) {
  const size = logos[partner.logo];
  return (
    <div className={cn('flex items-center justify-center overflow-hidden bg-white', className)}>
      <img
        src={partner.logo}
        alt={`${partner.name} logo`}
        width={size?.width}
        height={size?.height}
        loading="lazy"
        className={cn('w-full h-full object-contain', size?.zoom)}
      />
    </div>
  );
}

function SiteLink({ partner }: { partner: Partner }) {
  return (
    <p>
      <a href={partner.website} target="_blank" rel="noopener noreferrer" className="link inline-block py-2.5">
        Visit {partner.name}
      </a>
    </p>
  );
}

/** A shorter group, set side by side */
function Columns({ title, partners, tone }: { title: string; partners: Partner[]; tone: 'paper' | 'white' }) {
  return (
    <Section title={title} tone={tone}>
      <ul className="grid gap-x-10 gap-y-12 md:grid-cols-3">
        {partners.map((partner) => (
          <li key={partner.name} className="border-t border-ink-black/15 pt-6">
            <Logo partner={partner} className="h-32 w-full max-w-[15rem] border border-ink-black/15 p-3" />
            <h3 className="type-item mt-5">{partner.name}</h3>
            <p className="mt-2 muted">{partner.description}</p>
            <SiteLink partner={partner} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function PartnersPage() {
  return (
    <div>
      <PageHeader
        title="Our partners"
        lead="These organisations give us venues, funding, software and advice, and help us reach students."
      />

      <section className="pb-16 md:pb-24" aria-labelledby="main-partner">
        <Container>
          <div className="cut-b bg-white grid items-center gap-8 md:gap-14 p-6 sm:p-10 md:p-14 md:grid-cols-[5fr_6fr]">
            <Logo partner={mainPartner} className="w-full max-w-[26rem] aspect-[600/199] justify-self-center" />
            <div>
              <h2 id="main-partner" className="type-item muted">
                Main Partner
              </h2>
              <h3 className="type-section mt-2">{mainPartner.name}</h3>
              <p className="type-lead mt-4 max-w-[52ch]">{mainPartner.description}</p>
              <SiteLink partner={mainPartner} />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="key-partners">
        <Container className="grid gap-x-12 gap-y-8 lg:grid-cols-[17rem_1fr] items-start">
          <h2 id="key-partners" className="type-section lg:sticky lg:top-28">
            Key Partners
          </h2>
          <ul className="border-b border-ink-black/15">
            {keyPartners.map((partner) => (
              <li
                key={partner.name}
                className="grid gap-x-10 gap-y-4 border-t border-ink-black/15 py-8 sm:grid-cols-[11rem_1fr] items-start"
              >
                <Logo partner={partner} className="h-20 w-32 sm:h-28 sm:w-44 border border-ink-black/15 p-2" />
                <div>
                  <h3 className="type-item">{partner.name}</h3>
                  <p className="mt-2 max-w-[62ch] muted">{partner.description}</p>
                  <SiteLink partner={partner} />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Columns title="Supporting through BAGUS" partners={supportingPartners} tone="paper" />
      <Columns title="Government Partners" partners={governmentPartners} tone="white" />

      <Section tone="tint">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="type-section">Partner with us</h2>
            <p className="mt-4 max-w-[55ch] muted">
              If your organisation can offer a venue, funding or expertise for free coding classes, we would like to hear from you.
            </p>
          </div>
          <ButtonLink to="/contact" className="justify-self-start">
            Get in touch
          </ButtonLink>
        </div>
      </Section>
    </div>
  );
}
