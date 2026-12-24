export interface TeamMember {
  name: string;
  role: string;
  background: string;
  skills: string[];
  /** Path under /public, e.g. /assets/brian_profile.webp */
  image: string;
  /** Optional Tailwind object-position class to keep the face in frame */
  focus?: string;
}

const assetBase = '/assets';

export const leadership: TeamMember[] = [
  { name: 'Hongpeng Wei', role: 'President & Co-Founder', background: 'Ex-Computing @ VJC', skills: ['Python', 'AI'], image: `${assetBase}/hongpeng_profile.webp`, focus: 'object-top' },
  { name: 'Brian Lim', role: 'VP, COO & Co-Founder', background: 'Ex-Computing @ VJC', skills: ['Python', 'ML'], image: `${assetBase}/brian_profile.webp` },
  { name: 'Pratik Ghosh', role: 'Head of Curriculum', background: 'Ex-CS @ SP', skills: ['Python', 'AI'], image: `${assetBase}/pratik_profile.webp` },
  { name: 'Yixiang Fan', role: 'Head of Python', background: 'Ex-Computing @ HCI', skills: ['Python', 'SQL'], image: `${assetBase}/yixiang_profile.webp` },
  { name: 'Papangkorn Wangchochedkun', role: 'Head of Curriculum and AI/ML', background: 'CS @ NUS', skills: ['Python', 'AI'], image: `${assetBase}/pann_profile.webp` },
  { name: 'Nicholas Yeo', role: 'Head of Partnerships', background: 'Ex-Computing @ VJC', skills: ['Python', 'AI'], image: `${assetBase}/nicholas_profile.webp` },
];

export const tutors: TeamMember[] = [
  { name: 'Raghav Sriram', role: 'Python, Robotics & Quantum Computing', background: 'Ex-Computing @ VJC', skills: ['C++', 'Cybersecurity'], image: `${assetBase}/raghav_profile.webp` },
  { name: 'Apicha Maneerat', role: 'Python', background: 'Maths & CS @ NUS', skills: ['Python', 'Algorithms'], image: `${assetBase}/suki_profile.webp` },
  { name: 'Neil Bhandari', role: 'Python', background: 'Ex-Computing @ VJC', skills: ['Python', 'ML'], image: `${assetBase}/neil_profile.webp` },
  { name: 'Ashton Too', role: 'Python', background: 'Ex-Computing @ VJC', skills: ['Python', 'C#'], image: `${assetBase}/ashton_profile.webp` },
  { name: 'Kevin Chua', role: 'Python', background: 'Ex-Computing @ VJC', skills: ['Python', 'SQL'], image: `${assetBase}/kevin_profile.webp` },
  { name: 'Chee Heng Seow', role: 'Python', background: 'Ex-Computing @ HCI', skills: ['Python', 'AI'], image: `${assetBase}/cheeheng_profile.webp` },
  { name: 'Joel Lim', role: 'Python', background: 'Ex-Cybersecurity @ NYP', skills: ['Python', 'Security'], image: `${assetBase}/joel_profile.webp` },
  { name: 'Renae Gan', role: 'C and C#', background: 'Engineering @ NP', skills: ['C#', 'SQL'], image: `${assetBase}/renae_profile.webp` },
  { name: 'Boon How Low', role: 'Python', background: 'AI For Science @ NTU', skills: ['AI', 'ML'], image: `${assetBase}/boonhow_profile.webp` },
  { name: 'Katherine Dam', role: 'Python', background: 'Computing @ VJC', skills: ['Python', 'C++'], image: `${assetBase}/katherine_profile.webp` },
  { name: 'Ju Nin Chong', role: 'Python', background: 'Computing @ VJC', skills: ['Python', 'Robotics'], image: `${assetBase}/junin_profile.webp` },
  { name: 'Jace Han', role: 'Python', background: 'Data Scientist @ NHG', skills: ['AI', 'ML'], image: `${assetBase}/jace_profile.webp` },
  { name: 'Jerry Wang', role: 'Python', background: 'Computing @ VJC', skills: ['C++', 'Algorithms'], image: `${assetBase}/jerry_profile.webp` },
];
