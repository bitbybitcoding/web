import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { clubRainbowStory, peerChoiceStories } from '../data/stories';
import { cn } from '../lib/utils';
import { Container, Photo } from './ui';

const assetBase = '/assets';

function StoryText({ paragraphs, preview = 1, label }: { paragraphs: string[]; preview?: number; label?: string }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const hasMore = paragraphs.length > preview;
  const visible = expanded || !hasMore ? paragraphs : paragraphs.slice(0, preview);

  return (
    <div>
      <div id={id} className="type-body flex flex-col gap-4 max-w-[65ch]">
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
          className="link mt-3 inline-flex min-h-11 items-center gap-1.5"
        >
          {expanded ? 'Show less' : label ? `Read ${label}’s full story` : 'Read the full story'}
          <ChevronDown aria-hidden="true" className={cn('w-4 h-4', expanded && 'rotate-180')} />
        </button>
      )}
    </div>
  );
}

export function CommunityStories() {
  return (
    <section id="stories" className="bg-white py-16 md:py-24 scroll-mt-20">
      <Container>
        <h2 className="type-section">Stories</h2>
        <p className="type-body muted mt-4 max-w-[62ch]">
          Our students and partners on what learning to code with Bit by Bit meant to them, in their own words.
        </p>

        {/* Hackathon Peer Choice Award winners */}
        <article className="mt-12 md:mt-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center">
            <Photo
              src={`${assetBase}/story_peer_choice_award.webp`}
              alt="Two past students holding their Hackathon Peer Choice Award prizes alongside a Bit by Bit tutor"
              width={1600}
              height={1200}
              caption="Our Peer Choice Award winners with their prizes"
              cut="c"
              className="lg:col-span-7"
            />
            <div className="lg:col-span-5">
              <h3 className="type-section">
                From first lines of code to <em>Save the Turtles</em>
              </h3>
              <p className="type-body muted mt-4 max-w-[44ch]">
                Two past students of our 12-week Python programme, winners of the Hackathon Peer Choice Award, share
                their journeys.
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12 items-start">
            {peerChoiceStories.map((story) => (
              <div key={story.id} className="border-t border-ink-black/15 pt-6">
                <h4 className="type-item mb-4">{story.author}</h4>
                <StoryText paragraphs={story.paragraphs} />
              </div>
            ))}
          </div>
        </article>

        {/* Club Rainbow */}
        <article className="mt-20 md:mt-28 grid gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <h3 className="type-section">{clubRainbowStory.title}</h3>
            <p className="type-small font-bold muted mt-4 mb-6">By {clubRainbowStory.author}</p>
            <StoryText paragraphs={clubRainbowStory.paragraphs} preview={2} label="Club Rainbow" />
          </div>
          <Photo
            src={`${assetBase}/story_club_rainbow_session.webp`}
            alt="Group photo of young participants and Bit by Bit tutors in front of the Club Rainbow (Singapore) sign"
            width={1600}
            height={1200}
            caption="The coding bootcamp at Club Rainbow (Singapore), July 2026"
            cut="b"
            className="lg:col-span-6 lg:sticky lg:top-28 order-first lg:order-none"
          />
        </article>
      </Container>
    </section>
  );
}
