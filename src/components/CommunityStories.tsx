import { useId, useState } from 'react';
import { Award, ChevronDown, HeartHandshake, Quote } from 'lucide-react';
import { clubRainbowStory, peerChoiceStories } from '../data/stories';
import { cn } from '../lib/utils';

const assetBase = '/assets';

function StoryText({ paragraphs, preview = 1, label }: { paragraphs: string[]; preview?: number; label?: string }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const hasMore = paragraphs.length > preview;
  const visible = expanded || !hasMore ? paragraphs : paragraphs.slice(0, preview);

  return (
    <div>
      <div id={id} className="flex flex-col gap-3 md:gap-4 text-on-surface text-[14px] md:text-[15px] leading-relaxed">
        {visible.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={id}
          className="mt-4 inline-flex items-center gap-1.5 bg-surface border-2 border-ink-black text-ink-black font-label font-bold text-[12px] md:text-[13px] px-3 py-1.5 wiggly-border hard-shadow-sm hover-wiggle"
        >
          {expanded ? 'Show less' : label ? `Read ${label}’s full story` : 'Read the full story'}
          <ChevronDown className={cn('w-4 h-4 transition-transform', expanded && 'rotate-180')} />
        </button>
      )}
    </div>
  );
}

function Polaroid({ src, alt, caption, tilt }: { src: string; alt: string; caption: string; tilt: string }) {
  return (
    <figure className={cn('relative bg-surface-container-lowest p-3 pb-4 wiggly-border hard-shadow', tilt)}>
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-bit-green/80 border border-ink-black -rotate-3 z-10"
      />
      <div className="overflow-hidden border-2 border-ink-black aspect-[4/3]">
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
      </div>
      <figcaption className="pt-3 text-center font-label font-bold text-[12px] md:text-[13px] text-on-surface-variant">
        {caption}
      </figcaption>
    </figure>
  );
}

export function CommunityStories() {
  return (
    <section id="stories" className="py-14 md:py-20 px-4 sm:px-6 scroll-mt-24">
      <div className="max-w-container mx-auto flex flex-col gap-14 md:gap-20">
        <div className="text-center">
          <h2 className="font-display text-[24px] md:text-headline-lg text-ink-black">
            Stories from Our <span className="drawn-underline text-primary">Community</span>
          </h2>
          <p className="text-on-surface-variant text-[14px] md:text-[16px] mt-3 max-w-2xl mx-auto">
            In their own words: our students and partners on what learning to code with Bit by Bit meant to them.
          </p>
        </div>

        {/* Hackathon Peer Choice Award winners */}
        <article className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <Polaroid
              src={`${assetBase}/story_peer_choice_award.webp`}
              alt="Two past students holding their Hackathon Peer Choice Award prizes alongside a Bit by Bit tutor"
              caption="Our Peer Choice Award winners with their prizes"
              tilt="md:-rotate-2"
            />
          </div>
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-bit-green text-ink-black font-label font-bold text-[11px] md:text-[12px] px-3 py-1 border-2 border-ink-black organic-blob-1">
                <Award className="w-4 h-4" /> Hackathon Peer Choice Award winners
              </span>
              <h3 className="font-display text-[22px] md:text-[28px] font-bold text-ink-black mt-3 leading-tight">
                From first lines of code to <em>Save the Turtles</em>
              </h3>
              <p className="text-on-surface-variant font-label text-[13px] md:text-[14px] mt-1">
                Two past students of our 12-week Python programme share their journeys.
              </p>
            </div>
            {peerChoiceStories.map((story, i) => (
              <div
                key={story.id}
                className={cn(
                  'bg-surface p-5 md:p-7 wiggly-border hard-shadow',
                  i % 2 === 0 ? 'md:rotate-[0.5deg]' : 'md:-rotate-[0.5deg]',
                )}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Quote className="w-6 h-6 text-primary/40" aria-hidden="true" />
                  <h4 className="font-display text-[18px] md:text-[20px] font-bold text-ink-black">{story.author}</h4>
                </div>
                <StoryText paragraphs={story.paragraphs} />
              </div>
            ))}
          </div>
        </article>

        {/* Club Rainbow */}
        <article className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2 lg:order-2 lg:sticky lg:top-28">
            {/* A group photo of the session exists but is held back until photo consent is confirmed. */}
            <div className="bg-surface p-8 md:p-12 wiggly-border hard-shadow md:rotate-2 flex items-center justify-center">
              <img
                src={`${assetBase}/clubrainbow.webp`}
                alt="Club Rainbow (Singapore) logo"
                loading="lazy"
                className="max-h-40 w-auto object-contain"
              />
            </div>
          </div>
          <div className="lg:col-span-3 lg:order-1 bg-surface-container-low p-6 md:p-9 wiggly-border hard-shadow">
            <span className="inline-flex items-center gap-1.5 bg-primary-fixed text-primary font-label font-bold text-[11px] md:text-[12px] px-3 py-1 border-2 border-ink-black organic-blob-1">
              <HeartHandshake className="w-4 h-4" /> Community partner
            </span>
            <h3 className="font-display text-[20px] md:text-[26px] font-bold text-ink-black mt-3 mb-1 leading-tight">
              {clubRainbowStory.title}
            </h3>
            <p className="text-on-surface-variant font-label font-bold text-[13px] md:text-[14px] mb-5">
              By {clubRainbowStory.author}
            </p>
            <StoryText paragraphs={clubRainbowStory.paragraphs} preview={2} label="Club Rainbow" />
          </div>
        </article>
      </div>
    </section>
  );
}
