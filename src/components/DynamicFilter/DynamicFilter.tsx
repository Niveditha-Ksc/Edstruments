import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
  TextField,
  Typography
} from '@mui/material';
import { DynamicFilterProps, FilterField, FilterValue, FilterValues } from './types';

const renderField = (
  field: FilterField,
  value: FilterValue,
  onChange: (id: string, value: FilterValue) => void
) => {
  switch (field.type) {
    case 'text':
      return (
        <TextField
          id={field.id}
          label={field.label}
          placeholder={field.placeholder ?? 'Search…'}
          value={String(value ?? '')}
          onChange={(event) => onChange(field.id, event.target.value)}
          fullWidth
          size="small"
        />
      );

    case 'select':
      return (
        <FormControl fullWidth size="small">
          <InputLabel id={`${field.id}-label`}>{field.label}</InputLabel>
          <Select
            labelId={`${field.id}-label`}
            id={field.id}
            label={field.label}
            value={String(value ?? '')}
            onChange={(event: SelectChangeEvent<string>) => onChange(field.id, event.target.value)}
          >
            <MenuItem value="">Any</MenuItem>
            {field.options?.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );

    case 'multiselect':
      return (
        <FormControl fullWidth size="small">
          <InputLabel id={`${field.id}-label`}>{field.label}</InputLabel>
          <Select
            labelId={`${field.id}-label`}
            id={field.id}
            multiple
            value={(value as string[]) ?? []}
            onChange={(event) => onChange(field.id, event.target.value as string[])}
            input={<OutlinedInput label={field.label} />}
            renderValue={(selected) => (selected as string[]).join(', ')}
          >
            {field.options?.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                <Checkbox checked={Array.isArray(value) ? (value as string[]).includes(option.value) : false} />
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );

    case 'number-range':
      return (
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
          <TextField
            id={`${field.id}-min`}
            label={field.placeholder ?? 'Min'}
            type="number"
            value={isNumberRangeValue(value) ? value.min ?? '' : ''}
            onChange={(event) =>
              onChange(field.id, {
                ...(isNumberRangeValue(value) ? value : {}),
                min: event.target.value === '' ? undefined : Number(event.target.value)
              })
            }
            fullWidth
            size="small"
          />
          <TextField
            id={`${field.id}-max`}
            label="Max"
            type="number"
            value={isNumberRangeValue(value) ? value.max ?? '' : ''}
            onChange={(event) =>
              onChange(field.id, {
                ...(isNumberRangeValue(value) ? value : {}),
                max: event.target.value === '' ? undefined : Number(event.target.value)
              })
            }
            fullWidth
            size="small"
          />
        </Box>
      );

    case 'date-range':
      return (
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
          <TextField
            id={`${field.id}-start`}
            label="Start"
            type="date"
            value={isDateRangeValue(value) ? value.start ?? '' : ''}
            onChange={(event) =>
              onChange(field.id, {
                ...(isDateRangeValue(value) ? value : {}),
                start: event.target.value
              })
            }
            fullWidth
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            id={`${field.id}-end`}
            label="End"
            type="date"
            value={isDateRangeValue(value) ? value.end ?? '' : ''}
            onChange={(event) =>
              onChange(field.id, {
                ...(isDateRangeValue(value) ? value : {}),
                end: event.target.value
              })
            }
            fullWidth
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Box>
      );

    case 'checkbox':
      return (
        <FormControlLabel
          control={
            <Checkbox
              checked={Boolean(value)}
              onChange={(event) => onChange(field.id, event.target.checked)}
            />
          }
          label={field.placeholder ?? field.label}
        />
      );

    default:
      return null;
  }
};

const isNumberRangeValue = (value: FilterValue): value is { min?: number; max?: number } =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && ('min' in value || 'max' in value);

const isDateRangeValue = (value: FilterValue): value is { start?: string; end?: string } =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && ('start' in value || 'end' in value);

const getDefaultValue = (field: FilterField): FilterValue => {
  switch (field.type) {
    case 'multiselect':
      return [];
    case 'number-range':
      return { min: undefined, max: undefined };
    case 'date-range':
      return { start: '', end: '' };
    case 'checkbox':
      return false;
    default:
      return '';
  }
};

const getResetValues = (fields: FilterField[]) =>
  fields.reduce<FilterValues>((acc, field) => ({ ...acc, [field.id]: getDefaultValue(field) }), {});

const getActiveLabel = (field: FilterField, value: FilterValue) => {
  if (value === '' || value == null) return null;

  if (field.type === 'checkbox') {
    return value ? `${field.label}: Yes` : null;
  }

  if (field.type === 'multiselect' && Array.isArray(value)) {
    return value.length ? `${field.label}: ${value.join(', ')}` : null;
  }

  if (field.type === 'number-range' && isNumberRangeValue(value)) {
    const { min, max } = value;
    if (min == null && max == null) return null;
    return `${field.label}: ${min ?? '-'} to ${max ?? '-'}`;
  }

  if (field.type === 'date-range' && isDateRangeValue(value)) {
    const { start, end } = value;
    if (!start && !end) return null;
    return `${field.label}: ${start || 'Any'} → ${end || 'Any'}`;
  }

  return `${field.label}: ${String(value)}`;
};

export function DynamicFilter({ fields, values, onChange, onReset }: DynamicFilterProps) {
  const [localValues, setLocalValues] = useState(values);

  useEffect(() => {
    setLocalValues(values);
  }, [values]);

  const activeFilters = useMemo(
    () =>
      fields
        .map((field) => ({ field, label: getActiveLabel(field, localValues[field.id]) }))
        .filter(({ label }) => label),
    [fields, localValues]
  );

  const handleFieldChange = (id: string, value: FilterValue) => {
    setLocalValues((current) => ({ ...current, [id]: value }));
    onChange((currentValues) => ({ ...currentValues, [id]: value }));
  };

  const handleReset = () => {
    const resetValues = getResetValues(fields);
    setLocalValues(resetValues);
    onReset();
  };

  return (
    <Box sx={{ p: 3, borderRadius: 3, backgroundColor: 'background.paper', boxShadow: 3 }}>
      <Typography variant="h6" gutterBottom>
        Filter items
      </Typography>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
        {fields.map((field) => (
          <Box key={field.id} sx={{ display: 'grid', gap: 1 }}>
            {field.type !== 'checkbox' && <Typography variant="body2">{field.label}</Typography>}
            {renderField(field, localValues[field.id], handleFieldChange)}
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          mt: 4,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2
        }}
      >
        <Button variant="outlined" color="secondary" onClick={handleReset}>
          Reset filters
        </Button>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {activeFilters.length > 0 ? (
            activeFilters.map(({ field, label }) => (
              <Chip key={field.id} label={label} color="primary" />
            ))
          ) : (
            <Chip label="No active filters" color="default" />
          )}
        </Box>
      </Box>
    </Box>
  );
}
