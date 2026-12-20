/**
 * Everything personal lives here so Ashley can edit one file.
 * Anything marked TODO is a placeholder: do not publish with it still in.
 */
export const PROFILE = {
  name: 'Ashley',
  tagline: 'Engineering for living systems, and the web that carries it.',
  school: 'University of Nairobi',
  degree: 'Biosystems Engineering',
  role: 'Web developer',
  location: 'Nairobi, Kenya',
  about: [
    'I study Biosystems Engineering at the University of Nairobi, where the work sits between agriculture, water, soil and machines.',
    'I also build for the web. I like the same thing in both: a system that is simple to read and does its job.',
  ],
  email: 'TODO-add-email@example.com',
  links: [
    { label: 'GitHub', href: 'TODO' },
    { label: 'LinkedIn', href: 'TODO' },
  ],
};

export const FOCUS = [
  {
    title: 'Biosystems Engineering',
    body: 'Studying how biological and engineered systems work together: soil, water, crops, energy and the machines around them.',
    tags: ['Agriculture', 'Water', 'Soil', 'Systems'],
  },
  {
    title: 'Web development',
    body: 'Building clear, fast and accessible websites and tools.',
    tags: ['Frontend', 'Web apps', 'Design'],
  },
];

/** Projects arrive later. The section stays hidden until this has entries. */
export const PROJECTS: Array<{ title: string; summary: string; href?: string; tags: string[] }> = [];
