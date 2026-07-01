import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { vi } from 'vitest';
import { DynamicFilter } from './DynamicFilter';
import { sampleFilters } from '../../data/sampleFilters';
import type { FilterValues } from './types';

const defaultValues: FilterValues = {
  title: '',
  status: '',
  tags: [],
  range: { min: undefined, max: undefined },
  deadline: { start: '', end: '' },
  featured: false
};

test('renders dynamic filter fields and updates state', async () => {
  const user = userEvent.setup();
  let values = { ...defaultValues };
  const handleChange = (next: FilterValues | ((currentValues: FilterValues) => FilterValues)) => {
    values = typeof next === 'function' ? next(values) : next;
  };

  render(<DynamicFilter fields={sampleFilters} values={values} onChange={handleChange} onReset={() => {}} />);

  expect(screen.getByLabelText('Title')).toBeInTheDocument();
  expect(screen.getByLabelText('Status')).toBeInTheDocument();
  expect(screen.getByLabelText('Tags')).toBeInTheDocument();

  await act(async () => {
    await user.type(screen.getByLabelText('Title'), 'design');
  });
  expect(values.title).toBe('design');
});

test('shows reset button and no active filters when cleared', async () => {
  const user = userEvent.setup();
  const handleReset = vi.fn();
  render(<DynamicFilter fields={sampleFilters} values={defaultValues} onChange={() => {}} onReset={handleReset} />);

  await act(async () => {
    await user.click(screen.getByRole('button', { name: /reset/i }));
  });
  expect(handleReset).toHaveBeenCalled();
  expect(screen.getByText(/no active filters/i)).toBeInTheDocument();
});

test('resets the visible inputs when the reset action is triggered', async () => {
  const user = userEvent.setup();

  function ResettableFilter() {
    const [values, setValues] = useState<FilterValues>({
      ...defaultValues,
      title: 'design'
    });

    return (
      <DynamicFilter
        fields={sampleFilters}
        values={values}
        onChange={setValues}
        onReset={() => setValues(defaultValues)}
      />
    );
  }

  render(<ResettableFilter />);

  const input = screen.getByLabelText('Title');
  expect(input).toHaveValue('design');

  await act(async () => {
    await user.click(screen.getByRole('button', { name: /reset/i }));
  });

  expect(input).toHaveValue('');
  expect(screen.getByText(/no active filters/i)).toBeInTheDocument();
});
