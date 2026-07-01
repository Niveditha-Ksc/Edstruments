export interface SampleItem {
  id: string;
  title: string;
  status: 'draft' | 'published' | 'archived';
  tags: string[];
  hours: number;
  deadline: string;
  featured: boolean;
}

export const sampleItems: SampleItem[] = [
  {
    id: '1',
    title: 'Design system refresh',
    status: 'draft',
    tags: ['design', 'ux'],
    hours: 16,
    deadline: '2026-08-01',
    featured: false
  },
  {
    id: '2',
    title: 'Team onboarding flow',
    status: 'published',
    tags: ['engineering', 'ux'],
    hours: 40,
    deadline: '2026-07-25',
    featured: true
  },
  {
    id: '3',
    title: 'Performance optimization',
    status: 'archived',
    tags: ['engineering'],
    hours: 28,
    deadline: '2026-06-30',
    featured: false
  }
];
