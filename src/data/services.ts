export interface ServiceGroup {
  title: string
  description: string
  items: string[]
}

export const services: ServiceGroup[] = [
  {
    title: 'Build',
    description: 'Websites and mobile apps built for your business.',
    items: ['Websites', 'Mobile Apps'],
  },
  {
    title: 'Create',
    description: 'Video, AI video and content that gets attention.',
    items: ['Video Production', 'AI Video', 'Social Media Content', 'Ad Creatives'],
  },
  {
    title: 'Grow',
    description: 'Marketing and management that keeps you growing.',
    items: ['Digital Marketing', 'Social Media Management'],
  },
]
