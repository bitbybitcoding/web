import { useTallyEmbed } from '../hooks/useTallyEmbed';

interface TallyFormProps {
  /** Last part of the form's link: https://tally.so/r/<formId> */
  formId: string;
  title: string;
  /** Height in px until Tally resizes the frame to fit the form */
  height: number;
}

export function TallyForm({ formId, title, height }: TallyFormProps) {
  useTallyEmbed();

  return (
    <>
      <iframe
      data-tally-src={`https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1`}
      loading="lazy"
      width="100%"
      height={height}
      frameBorder="0"
      marginHeight={0}
      marginWidth={0}
      title={title}
      className="w-full"
      />
      <p className="text-on-surface-variant text-[13px] mt-3">
        Form not showing?{' '}
        <a
          href={`https://tally.so/r/${formId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline"
        >
          Open it in a new tab
        </a>
      </p>
    </>
  );
}
