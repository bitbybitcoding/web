// Anonymous student quotations as published in the impact reports. Do not edit the wording.

export interface Testimonial {
  quote: string;
  /** The class the student was in */
  term: 'Bootcamp' | 'Term 1' | 'Term 2';
}

export const featuredTestimonial: Testimonial = {
  quote: 'I went from no knowledge to actually being able to code something simple.',
  term: 'Term 1',
};

export const testimonials: Testimonial[] = [
  { quote: 'I feel more confident and less intimidated by coding.', term: 'Bootcamp' },
  {
    quote: 'The tutors were very friendly and helpful! They were very welcoming and clear in explaining.',
    term: 'Bootcamp',
  },
  {
    quote:
      'Compared to self-learning, learning under the guidance of an experienced mentor with a structured roadmap helps me to stay on the right track.',
    term: 'Term 1',
  },
  { quote: 'I want to build something with the knowledge I gained', term: 'Term 2' },
];
