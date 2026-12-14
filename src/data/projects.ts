import type { WebsiteProject } from '../types'

// Add a new website project by copying one of the objects below.
// screenshotSrc should point at an image under public/media/projects/.

export const websiteProjects: WebsiteProject[] = [
  {
    id: 'atelier-forme',
    name: 'Atelier Forme',
    category: 'Interior Design Studio',
    description: 'A website for an interior architecture and design studio.',
    url: 'https://roomart.netlify.app/',
    screenshotSrc: '/media/projects/atelier-forme.jpg',
    tags: ['Interior Design', 'Studio Website'],
  },
  {
    id: 'maison-lune',
    name: 'Maison Lune',
    category: 'Fashion Boutique',
    description: 'A boutique website presenting bridal, evening and signature collections.',
    url: 'https://clothing-sk.netlify.app/',
    screenshotSrc: '/media/projects/maison-lune.jpg',
    tags: ['Fashion', 'Boutique Website'],
  },
  {
    id: 'lumiere-bistro',
    name: 'Lumière Bistro',
    category: 'Restaurant',
    description: 'A fine dining website for a seasonal restaurant.',
    url: 'https://resto-sk.netlify.app/',
    screenshotSrc: '/media/projects/lumiere-bistro.jpg',
    tags: ['Restaurant', 'Fine Dining Website'],
  },
]
