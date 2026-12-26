
export interface Quote {
  text: string;
  /** Who said it, without anything that points to one person. */
  by: string;
}

/**
 * The first quotation large, the rest smaller in columns.
 *
 *   <Quotes quotes={[{ text: '...', by: 'Term 2 student' }]} />
 */
export function Quotes({ quotes, className }: { quotes: Quote[]; className?: string }) {
  const [first, ...rest] = quotes;
  return (
    <div className={className}>
      <figure>
        <blockquote>
          <p className="font-display font-medium text-[clamp(1.75rem,1.1rem+2.6vw,3.25rem)] leading-[1.2] text-balance max-w-[24ch]">“{first.text}”</p>
        </blockquote>
        <figcaption className="type-body mt-4 muted">{first.by}</figcaption>
      </figure>
      <div className="mt-12 gap-10 sm:columns-2 lg:columns-3">
        {rest.map((quote) => (
          <figure key={quote.text} className="mb-10 break-inside-avoid border-t border-ink-black/15 pt-5">
            <blockquote>
              <p className="type-quote">“{quote.text}”</p>
            </blockquote>
            <figcaption className="type-small mt-3 muted">{quote.by}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
