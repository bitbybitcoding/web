import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, PageHeader, Photo } from '../components/ui';
import { cn } from '../lib/utils';

const assetBase = '/assets';

const blogPosts = [
  {
    slug: 'why-we-founded-bit-by-bit',
    title: 'Why We Founded Bit by Bit Coding',
    excerpt: 'On equity in coding education, opening doors, and how we got there.',
    author: 'Hongpeng Wei',
    date: 'January 2026',
    readTime: '8 min read',
    category: 'Opinion',
    tags: ['#student-stories', '#equity', '#events'],
    image: `${assetBase}/bootcamp_photo.webp`,
    imageAlt: 'A large group of students and tutors standing together at the back of a classroom',
  },
  {
    slug: 'march-2026-bootcamp-recap',
    title: 'March 2026 Bootcamp Recap',
    excerpt: 'Our first bootcamp brought together aspiring coders from all over Singapore.',
    author: 'Brian Lim',
    date: 'March 2026',
    readTime: '5 min read',
    category: 'Events',
    tags: ['#bootcamp', '#events'],
    image: `${assetBase}/term1_mar28_csm_class_from_back.webp`,
    imageAlt: 'The March 2026 bootcamp class at CSM Academy, seen from the back of the room',
  },
  {
    slug: 'teaching-python-to-beginners',
    title: 'Teaching Python to Complete Beginners',
    excerpt: 'What we learned from our first cohort of students who had never coded before.',
    author: 'Pratik Ghosh',
    date: 'April 2026',
    readTime: '6 min read',
    category: 'Curriculum',
    tags: ['#curriculum', '#python', '#teaching'],
    image: `${assetBase}/wework_class_term1.webp`,
    imageAlt: 'A Term 1 class at WeWork, with code on two wall screens',
  },
];

const allCategories = ['All', 'Opinion', 'Events', 'Curriculum'];

export function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        query.length === 0 ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.join(' ').toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <>
      <PageHeader title="Our Blog" lead="Thoughts on coding education, equity, and building a community that learns together." />

      <Container className="pb-20">
        <div className="flex flex-col gap-4 border-y border-ink-black/15 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-1">
            {allCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className="min-h-11 min-w-11 px-2 font-bold"
              >
                <span className={cn(activeCategory === cat ? 'here' : 'muted')}>{cat}</span>
              </button>
            ))}
          </div>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search blog posts"
            aria-label="Search blog posts"
            className="min-h-11 w-full border-2 border-ink-black/60 bg-white px-3 text-base md:w-72"
          />
        </div>

        <ul aria-live="polite">
          {filteredPosts.map((post, i) => (
            <li key={post.slug} className="border-b border-ink-black/15">
              <Link
                to={`/blog/${post.slug}`}
                className={cn(
                  'group grid gap-x-10 gap-y-5 py-8 md:py-12 md:items-center',
                  i === 0 ? 'md:grid-cols-[7fr_5fr]' : 'md:grid-cols-[4fr_8fr]',
                )}
              >
                <Photo
                  src={post.image}
                  alt={post.imageAlt}
                  width={1600}
                  height={1200}
                  eager={i === 0}
                  cut={(['a', 'b', 'c'] as const)[i % 3]}
                  imgClassName="aspect-[3/2]"
                />
                <div>
                  <h2
                    className={cn(
                      i === 0 ? 'type-section' : 'font-display font-semibold text-[1.625rem] leading-tight text-balance',
                      'underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-primary',
                    )}
                  >
                    {post.title}
                  </h2>
                  <p className="type-lead mt-3 max-w-[48ch] muted">{post.excerpt}</p>
                  <p className="type-small mt-4 muted">
                    By {post.author}, {post.date}. {post.readTime.replace(' min read', ' minutes to read')}.
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {filteredPosts.length === 0 && <p className="type-body mt-8 muted">No posts match your current filters.</p>}
      </Container>
    </>
  );
}
