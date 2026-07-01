import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { DynamicFilter } from './DynamicFilter';
import { sampleFilters } from '../../data/sampleFilters';
import type { FilterValues } from './types';

const meta: Meta<typeof DynamicFilter> = {
  title: 'Components/DynamicFilter',
  component: DynamicFilter,
  parameters: {
    controls: { hideNoControlsWarning: true }
  }
};

export default meta;

type Story = StoryObj<typeof DynamicFilter>;

export const Default: Story = {
  render: () => {
    const [values, setValues] = useState<FilterValues>({
      title: '',
      status: '',
      tags: [],
      range: { min: undefined, max: undefined },
      deadline: { start: '', end: '' },
      featured: false
    });

    return (
      <div style={{ padding: 24, maxWidth: 800 }}>
        <DynamicFilter
          fields={sampleFilters}
          values={values}
          onChange={setValues}
          onReset={() =>
            setValues({
              title: '',
              status: '',
              tags: [],
              range: { min: undefined, max: undefined },
              deadline: { start: '', end: '' },
              featured: false
            })
          }
        />
      </div>
    );
  }
};
