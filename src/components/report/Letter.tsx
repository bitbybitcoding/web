import { ChevronDown } from 'lucide-react';

/**
 * A personal letter: photo, a short line from it, and the whole text behind "Read the whole letter".
 *
 *   <Letter name="..." role="..." photo="/assets/x.webp" width={800} height={1000} excerpt="..." paragraphs={[...]} />
 */
export function Letter({
  name,
  role,
  photo,
  width,
  height,
  excerpt,
  paragraphs,
}: {
  name: string;
  role: string;
  photo: string;
  width: number;
  height: number;
  excerpt: string;
  paragraphs: string[];
}) {
  return (
    <article>
      <div className="flex items-end gap-5">
        <img src={photo} alt={`Portrait of ${name}`} width={width} height={height} loading="lazy" className="cut-a w-24 md:w-32 aspect-[4/5] object-cover" />
        <div>
          <h3 className="type-item">{name}</h3>
          <p className="type-small muted">{role}</p>
        </div>
      </div>
      <blockquote className="mt-6">
        <p className="type-quote max-w-[24ch]">“{excerpt}”</p>
      </blockquote>
      {/* A printed letter is printed whole */}
      <details className="group mt-4 print:[&::details-content]:[content-visibility:visible]">
        <summary className="link inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 print:hidden [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Read the whole letter</span>
          <span className="hidden group-open:inline">Close the letter</span>
          <ChevronDown aria-hidden="true" className="w-4 h-4 group-open:rotate-180" />
        </summary>
        <div className="type-body mt-4 flex max-w-[62ch] flex-col gap-4">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </details>
    </article>
  );
}
