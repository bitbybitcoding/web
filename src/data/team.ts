export interface TeamMember {
  name: string;
  role: string;
  background: string;
  skills: string[];
  /** Path under /public, e.g. /assets/brian_profile.webp */
  image: string;
  /** Optional Tailwind object-position class to keep the face in frame */
  focus?: string;
  /** Optional quote in the member's own words. Don't edit without asking them. */
  quote?: string;
}

const assetBase = '/assets';

export const leadership: TeamMember[] = [
  {
    name: 'Hongpeng Wei',
    role: 'President & Co-Founder',
    background: 'Ex-Computing @ VJC',
    skills: ['Python', 'AI'],
    image: `${assetBase}/hongpeng_profile.webp`,
    focus: 'object-top',
    quote: "I love seeing students' eyes light up when their code finally runs. I want to help every youth find their superpower in coding.",
  },
  {
    name: 'Brian Lim',
    role: 'VP, COO & Co-Founder',
    background: 'Ex-Computing @ VJC',
    skills: ['Python', 'ML'],
    image: `${assetBase}/brian_profile.webp`,
    quote: "I've always believed that the best way to master a craft is to share it. BbB is my creative space where technical expertise meets my love for inspiring others.",
  },
  {
    name: 'Pratik Ghosh',
    role: 'Head of Curriculum',
    background: 'Ex-CS @ SP',
    skills: ['Python', 'AI'],
    image: `${assetBase}/pratik_profile.webp`,
    quote: "Knowledge is like power — it grows the more you share it.",
  },
  {
    name: 'Yixiang Fan',
    role: 'Head of Python',
    background: 'Ex-Computing @ HCI',
    skills: ['Python', 'SQL'],
    image: `${assetBase}/yixiang_profile.webp`,
    quote: "I enjoy the moment when I get the desired output, when the countless hours spent working and remedying the code proved to be worth it.",
  },
  {
    name: 'Papangkorn Wangchochedkun',
    role: 'Head of Curriculum and AI/ML',
    background: 'CS @ NUS',
    skills: ['Python', 'AI'],
    image: `${assetBase}/pann_profile.webp`,
    quote: "Just a guy who enjoys algorithmic problem solving.",
  },
  {
    name: 'Nicholas Yeo',
    role: 'Head of Partnerships',
    background: 'Ex-Computing @ VJC',
    skills: ['Python', 'AI'],
    image: `${assetBase}/nicholas_profile.webp`,
    quote: "never played tag because I knew I was it",
  },
];

export const tutors: TeamMember[] = [
  {
    name: 'Raghav Sriram',
    role: 'Python, Robotics & Quantum Computing',
    background: 'Ex-Computing @ VJC',
    skills: ['C++', 'Cybersecurity'],
    image: `${assetBase}/raghav_profile.webp`,
    quote: "Quantum Computing Researcher & Hardware Security Engineer who loves Monster Energy, motorbikes and lockpicking.",
  },
  {
    name: 'Apicha Maneerat',
    role: 'Python',
    background: 'Maths & CS @ NUS',
    skills: ['Python', 'Algorithms'],
    image: `${assetBase}/suki_profile.webp`,
    quote: "The most elegant solutions in computer science and life are often the simplest. I want to help every student grasp how technology truly works, so they can find the simple path to solving any challenge.",
  },
  {
    name: 'Neil Bhandari',
    role: 'Python',
    background: 'Ex-Computing @ VJC',
    skills: ['Python', 'ML'],
    image: `${assetBase}/neil_profile.webp`,
    quote: "Building great tech isn't just about code; it's about solving real user problems. I help students see the big picture.",
  },
  {
    name: 'Ashton Too',
    role: 'Python',
    background: 'Ex-Computing @ VJC',
    skills: ['Python', 'C#'],
    image: `${assetBase}/ashton_profile.webp`,
    quote: "Building games is my cup of tea. I look forward to sharing my knowledge in it.",
  },
  {
    name: 'Kevin Chua',
    role: 'Python',
    background: 'Ex-Computing @ VJC',
    skills: ['Python', 'SQL'],
    image: `${assetBase}/kevin_profile.webp`,
    quote: "Computing doesn't have to always be a boring 6-7 hour long lecture to sit through, with me it'll be fun!",
  },
  {
    name: 'Chee Heng Seow',
    role: 'Python',
    background: 'Ex-Computing @ HCI',
    skills: ['Python', 'AI'],
    image: `${assetBase}/cheeheng_profile.webp`,
    quote: "I want to share my love for coding, and inspire the next batch to make their communities a better place.",
  },
  {
    name: 'Joel Lim',
    role: 'Python',
    background: 'Ex-Cybersecurity @ NYP',
    skills: ['Python', 'Security'],
    image: `${assetBase}/joel_profile.webp`,
    quote: "Programming is the closest thing we have to real-world magic; I tutor because I want to help more people learn how to cast the spells.",
  },
  {
    name: 'Renae Gan',
    role: 'C and C#',
    background: 'Engineering @ NP',
    skills: ['C#', 'SQL'],
    image: `${assetBase}/renae_profile.webp`,
    quote: "Through teaching others how to code, I hope that I can provide the opportunity for students to derive satisfaction from seeing their code work wonders for them!",
  },
  {
    name: 'Boon How Low',
    role: 'Python',
    background: 'AI For Science @ NTU',
    skills: ['AI', 'ML'],
    image: `${assetBase}/boonhow_profile.webp`,
    quote: "Just tinkering through life, and enjoying the process of creating the most random things possible.",
  },
  {
    name: 'Katherine Dam',
    role: 'Python',
    background: 'Computing @ VJC',
    skills: ['Python', 'C++'],
    image: `${assetBase}/katherine_profile.webp`,
    quote: "I enjoy seeing how motivated people are when programming, and I want to show others how fun coding can be.",
  },
  {
    name: 'Ju Nin Chong',
    role: 'Python',
    background: 'Computing @ VJC',
    skills: ['Python', 'Robotics'],
    image: `${assetBase}/junin_profile.webp`,
    quote: "I wish to inspire students who were once like me as a beginner in coding, and give them the same encouragement that helped me grow into someone passionate about technology.",
  },
  {
    name: 'Jace Han',
    role: 'Python',
    background: 'Data Scientist @ NHG',
    skills: ['AI', 'ML'],
    image: `${assetBase}/jace_profile.webp`,
    quote: "Every curious mind deserves a shot. I can't wait to see students go from 'I can't...' to 'I built this!'.",
  },
  {
    name: 'Jerry Wang',
    role: 'Python',
    background: 'Computing @ VJC',
    skills: ['C++', 'Algorithms'],
    image: `${assetBase}/jerry_profile.webp`,
    quote: "It’s okay not to know the answer. What matters is having the courage to find it.",
  },
  {
    name: 'Maaya Tejoh',
    role: 'Python',
    background: 'Computing @ VJC',
    skills: ['Python', 'ML'],
    image: `${assetBase}/maaya_profile.webp`,
    quote: "I hope to share my passion for coding, and show students how they can turn their ideas into something meaningful through technology.",
  },
];
