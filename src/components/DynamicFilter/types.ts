export type FilterFieldType =
  | 'text'
  | 'select'
  | 'multiselect'
  | 'number-range'
  | 'date-range'
  | 'checkbox';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterField {
  id: string;
  label: string;
  type: FilterFieldType;
  placeholder?: string;
  options?: FilterOption[];
  min?: number;
  max?: number;
}

export type FilterValue =
  | string
  | string[]
  | { min?: number; max?: number }
  | { start?: string; end?: string }
  | boolean;

export type FilterValues = Record<string, FilterValue>;

export interface DynamicFilterProps {
  fields: FilterField[];
  values: FilterValues;
  onChange: (values: FilterValues | ((currentValues: FilterValues) => FilterValues)) => void;
  onReset: () => void;
}
