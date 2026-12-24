import { useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Lightbox } from '../components/Lightbox';

interface GalleryImage {
  file: string;
  /** Pixel size of the file, so the page can reserve space and load photos lazily */
  width: number;
  height: number;
  alt: string;
  /** Small label shown on the photo: a date (Term 2) or venue (Term 1) */
  tag?: string;
}

interface GallerySection {
  id: string;
  title: string;
  period: string;
  description: string;
  images: GalleryImage[];
}

// Term 2 photos were selected from the BbB Term 2 Google Drive folder and
// converted to webp (max 1600px) in public/assets/.
const term2Images: GalleryImage[] = [
  { file: 'term2_jul18_class_lecture.webp', width: 1600, height: 1200, tag: '18 Jul', alt: 'Tutor presenting a "Learning How to Learn" slide to the Term 2 Python class' },
  { file: 'term2_aug08_tutor_and_student.webp', width: 1600, height: 1200, tag: '8 Aug', alt: 'Tutor smiling as a student works through a coding exercise' },
  { file: 'term2_aug08_tutoring_at_table.webp', width: 1600, height: 1200, tag: '8 Aug', alt: 'Tutor helping a student at a high table while classmates code' },
  { file: 'term2_aug22_group_coding.webp', width: 1600, height: 900, tag: '22 Aug', alt: 'Students coding together on laptops at a shared table' },
  { file: 'term2_aug22_class_wide.webp', width: 1600, height: 1200, tag: '22 Aug', alt: 'Wide view of the class coding while a mentor checks in' },
  { file: 'term2_aug22_pair_debugging.webp', width: 1600, height: 1200, tag: '22 Aug', alt: 'Two students debugging code together on one laptop' },
  { file: 'term2_aug29_tutor_guiding.webp', width: 1600, height: 1200, tag: '29 Aug', alt: 'Tutor pointing out a fix on a student’s tablet keyboard' },
  { file: 'term2_sep05_study_group.webp', width: 1600, height: 1200, tag: '5 Sep', alt: 'Study group working through course material on laptops and tablets' },
  { file: 'term2_oct01_bagus_certificate.webp', width: 1600, height: 1067, tag: '1 Oct', alt: 'BbB President receiving a BAGUS Groundmakers Leadership Programme certificate' },
  { file: 'term2_oct10_tech_in_finance_talk.webp', width: 1600, height: 1200, tag: '10 Oct', alt: 'Students in a small-group "Tech in Finance" career chat with a mentor' },
  { file: 'term2_oct10_group_discussion.webp', width: 1600, height: 1200, tag: '10 Oct', alt: 'Students and tutors in a group discussion' },
  { file: 'term2_oct10_small_group.webp', width: 1600, height: 1200, tag: '10 Oct', alt: 'Mentor talking with a small group of students' },
  { file: 'term2_oct24_mission_talk.webp', width: 1600, height: 1200, tag: '24 Oct', alt: 'Opening the Term 2 showcase with BbB’s mission statement' },
  { file: 'term2_oct24_showcase_welcome.webp', width: 1600, height: 1200, tag: '24 Oct', alt: 'Tutors setting up the Term 2 showcase as judges take their seats' },
  { file: 'term2_oct24_showcase_presentation.webp', width: 1600, height: 1200, tag: '24 Oct', alt: 'Student presenting their project to judges and parents at the showcase' },
  { file: 'term2_oct24_live_coding.webp', width: 1200, height: 1600, tag: '24 Oct', alt: 'Student live-coding a Python demo at the showcase' },
  { file: 'term2_oct24_route_finder_demo.webp', width: 1600, height: 848, tag: '24 Oct', alt: 'Student team presenting their Python route-finder project' },
  { file: 'term2_oct24_pair_presentation.webp', width: 1536, height: 1098, tag: '24 Oct', alt: 'Two students presenting their code to the audience and judges' },
  { file: 'term2_oct24_trio_presentation.webp', width: 1600, height: 900, tag: '24 Oct', alt: 'Three students presenting their project to the room' },
  { file: 'term2_oct24_study_planner_demo.webp', width: 1200, height: 1600, tag: '24 Oct', alt: 'Student demoing a Python study planner app' },
  { file: 'term2_oct24_presenting_to_judges.webp', width: 1536, height: 998, tag: '24 Oct', alt: 'Student explaining their project to the judging panel' },
  { file: 'term2_oct24_judging_panel.webp', width: 1200, height: 1600, tag: '24 Oct', alt: 'Judging panel watching a student presentation' },
  { file: 'term2_oct24_showcase_lunch.webp', width: 1600, height: 1200, tag: '24 Oct', alt: 'Students, parents and judges mingling over lunch after the showcase' },
];

const term1Images: GalleryImage[] = [
  { file: 'scape_class_term1.webp', width: 1600, height: 1200, tag: '*SCAPE', alt: 'A full Python class at *SCAPE, with tutors checking in on students’ laptops' },
  { file: 'wework_class_brianteaching_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Tutor Brian teaching lists and dictionaries from the front of the classroom' },
  { file: 'wework_class_nicholasguiding_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Tutor Nicholas leaning in to help a student with their code' },
  { file: 'wework_class_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Students following along on their laptops as code is shown on the classroom screens' },
  { file: 'scape_class_pannteaching_term1.webp', width: 1600, height: 1200, tag: '*SCAPE', alt: 'Tutor Pann teaching comparison operators to a packed class' },
  { file: 'wework_class_frombackleft_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'View from the back of the classroom during a Python lesson' },
  { file: 'scape_class_pannbrianselfie_term1.webp', width: 1600, height: 1200, tag: '*SCAPE', alt: 'Tutors Pann and Brian sharing a selfie in front of the lesson slides' },
  { file: 'wework_class_frombackmiddle_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Students working through exercises while a tutor teaches from the front' },
  { file: 'wework_class_nicholastutoringcloseup_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Tutor Nicholas crouching beside a student’s desk to talk through their code' },
  { file: 'wework_class_frombackright_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'A full classroom coding along with the lesson on screen' },
  { file: 'scape_class_frombackmiddle_term1.webp', width: 1600, height: 1200, tag: '*SCAPE', alt: 'Tutors walking between tables to help students during class' },
  { file: 'wework_class_frombackright2_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Students coding on their laptops during a lesson' },
  { file: 'scape_class_pannteachingzoomed_term1.webp', width: 1200, height: 1600, tag: '*SCAPE', alt: 'Tutor Pann presenting to the class' },
  { file: 'wework_class_pratikteachingzoomed_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Tutor Pratik teaching from the front as students code along' },
  { file: 'csm_class_frombackleft_term1.webp', width: 1600, height: 1200, tag: 'CSM Academy', alt: 'Students coding along during our first bootcamp at CSM Academy International' },
  { file: 'bootcamp_photo.webp', width: 1600, height: 1200, tag: 'CSM Academy', alt: 'Group photo of students and tutors at our first bootcamp' },
  { file: 'suki_teaching_whiteboard.webp', width: 1600, height: 1200, tag: 'CSM Academy', alt: 'Tutor Suki explaining a concept on the whiteboard' },
  { file: 'tutor_debate_session.webp', width: 1600, height: 1200, tag: 'CSM Academy', alt: 'Students at work across the bootcamp classroom' },
  { file: 'zoomed_in_kevin_teaching.webp', width: 1168, height: 1558, tag: 'CSM Academy', alt: 'Tutor Kevin walking students through code at the bootcamp' },
  { file: 'wework_class_wholepanel_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Guest panellists Christopher Soh (Republic Polytechnic) and Ridzwan Bin Suri (Victoria Junior College) sharing their experiences with students' },
  { file: 'wework_class_mrchriszoomed_term1.webp', width: 1200, height: 1600, tag: 'WeWork', alt: 'Christopher Soh, Senior Lecturer at Republic Polytechnic, answering students’ questions' },
  { file: 'wework_class_panelfrombackright_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Students applauding during the panel session' },
  { file: 'wework_class_hackathonfrombackleft_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Students settling in for the end-of-term hackathon' },
  { file: 'wework_class_mrridzwandiscussionzoomed_term1.webp', width: 1200, height: 1600, tag: 'WeWork', alt: 'Students chatting with Ridzwan Bin Suri after the panel' },
  { file: 'wework_class_hackathongroupzoomed_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'A team collaborating on their hackathon project' },
  { file: 'wework_class_mrridzwanzoomed_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Ridzwan Bin Suri, Head of H2 Computing at Victoria Junior College, sharing advice with students' },
  { file: 'wework_class_panelfrombackleft_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'Students gathered round for the panel discussion' },
  { file: 'wework_class_panelhongpengzoomed_term1.webp', width: 1600, height: 1200, tag: 'WeWork', alt: 'BbB President Hongpeng joining guests on the discussion panel' },
];

const sections: GallerySection[] = [
  {
    id: 'term-2',
    title: 'Term 2',
    period: 'July–October 2026',
    description: 'Weekly Python classes, mentor chats, and our end-of-term student showcase.',
    images: term2Images,
  },
  {
    id: 'term-1',
    title: 'Term 1',
    period: 'Early 2026',
    description: 'Our first bootcamp and Python cohort at *SCAPE, WeWork and CSM Academy.',
    images: term1Images,
  },
];

const assetBase = '/assets';

export function GalleryPage() {
  const [open, setOpen] = useState<{ section: number; index: number } | null>(null);
  // The photo button that opened the viewer, so focus can return to it on close
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const openSection = open ? sections[open.section] : null;

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-4 md:gap-6 py-12 md:py-16 px-4 sm:px-6 max-w-container mx-auto">
        <h1 className="font-display text-[28px] sm:text-[36px] md:text-[48px] text-ink-black leading-tight">
          Event <span className="drawn-underline text-primary">Gallery</span>
        </h1>
        <p className="text-on-surface-variant text-[16px] md:text-[18px] max-w-2xl leading-relaxed px-2 sm:px-0">
          Snapshots from BbB classes, bootcamps, mentoring sessions and showcases.
        </p>
        <nav className="flex flex-wrap justify-center gap-3" aria-label="Gallery sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="bg-surface border-2 border-ink-black text-ink-black font-label font-bold text-[13px] md:text-[14px] px-4 md:px-5 py-2 wiggly-border hard-shadow-sm hover-wiggle"
            >
              {section.title}
            </a>
          ))}
        </nav>
      </section>

      {sections.map((section, sectionIndex) => (
        <section
          key={section.id}
          id={section.id}
          className="px-4 sm:px-6 pb-16 md:pb-20 max-w-container mx-auto w-full scroll-mt-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-5 md:mb-6">
            <h2 className="font-display text-[24px] md:text-[32px] text-ink-black">{section.title}</h2>
            <p className="text-on-surface-variant font-label text-[13px] md:text-[14px]">
              {section.period} · {section.description}
            </p>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4">
            {section.images.map((image, imageIndex) => (
              <figure
                key={image.file}
                className="group relative break-inside-avoid wiggly-border hard-shadow hover-wiggle overflow-hidden"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setOpen({ section: sectionIndex, index: imageIndex });
                  }}
                  aria-label={`View larger: ${image.alt}`}
                  className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-4 focus-visible:outline-primary"
                >
                  <img
                    src={`${assetBase}/${image.file}`}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 w-8 h-8 bg-surface border-2 border-ink-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4 text-ink-black" />
                  </span>
                </button>
                {image.tag && (
                  <figcaption className="pointer-events-none absolute bottom-2 left-2 bg-bit-green text-ink-black font-label font-bold text-[11px] md:text-[12px] px-2 py-0.5 border-2 border-ink-black organic-blob-1">
                    {image.tag}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      ))}

      {open && openSection && (
        <Lightbox
          images={openSection.images.map((image) => ({
            src: `${assetBase}/${image.file}`,
            alt: image.alt,
            caption: image.tag,
          }))}
          index={open.index}
          label={openSection.title}
          onIndexChange={(index) => setOpen({ section: open.section, index })}
          onClose={() => {
            setOpen(null);
            triggerRef.current?.focus();
          }}
        />
      )}
    </div>
  );
}
