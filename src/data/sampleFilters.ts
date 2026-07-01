import { FilterField } from '../components/DynamicFilter/types';

export const sampleFilters: FilterField[] = [
  {
    id: 'title',
    label: 'Title',
    type: 'text',
    placeholder: 'Contains text'
  },
  {
    id: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'draft', label: 'Draft' },
      { value: 'published', label: 'Published' },
      { value: 'archived', label: 'Archived' }
    ]
  },
  {
    id: 'tags',
    label: 'Tags',
    type: 'multiselect',
    options: [
      { value: 'design', label: 'Design' },
      { value: 'ux', label: 'UX' },
      { value: 'engineering', label: 'Engineering' }
    ]
  },
  {
    id: 'range',
    label: 'Estimated hours',
    type: 'number-range',
    placeholder: 'Min hours'
  },
  {
    id: 'deadline',
    label: 'Deadline',
    type: 'date-range'
  },
  {
    id: 'featured',
    label: 'Featured item',
    type: 'checkbox',
    placeholder: 'Show only featured'
  }
];
