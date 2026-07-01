import { useEffect, useMemo, useState } from 'react';
import { DynamicFilter } from './components/DynamicFilter/DynamicFilter';
import { FilterField, FilterValues } from './components/DynamicFilter/types';
import { Box, Card, CardContent, Container, CssBaseline, Paper, Typography, Chip } from '@mui/material';

interface Item {
  id: string;
  title: string;
  status: string;
  tags: string[];
  hours: number;
  deadline: string;
  featured: boolean;
}

const defaultValues: FilterValues = {
  title: '',
  status: '',
  tags: [],
  range: { min: undefined, max: undefined },
  deadline: { start: '', end: '' },
  featured: false
};

function matchesFilter(item: Item, values: FilterValues, fields: FilterField[]) {
  return fields.every((field) => {
    const value = values[field.id];
    if (value == null || value === '' || (Array.isArray(value) && value.length === 0)) {
      return true;
    }

    switch (field.type) {
      case 'text':
        return item.title.toLowerCase().includes(String(value).toLowerCase());
      case 'select':
        return value === '' || item.status === value;
      case 'multiselect':
        return (
          Array.isArray(value) &&
          value.every((selected) => item.tags.includes(selected))
        );
      case 'number-range': {
        const { min, max } = value as { min?: number; max?: number };
        if (min != null && item.hours < min) return false;
        if (max != null && item.hours > max) return false;
        return true;
      }
      case 'date-range': {
        const { start, end } = value as { start?: string; end?: string };
        if (start && item.deadline < start) return false;
        if (end && item.deadline > end) return false;
        return true;
      }
      case 'checkbox':
        return value ? item.featured === true : true;
      default:
        return true;
    }
  });
}

function App() {
  const [fields, setFields] = useState<FilterField[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [filterValues, setFilterValues] = useState<FilterValues>(defaultValues);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [filtersResponse, itemsResponse] = await Promise.all([
        fetch('/api/filters'),
        fetch('/api/items')
      ]);

      const filtersPayload = await filtersResponse.json();
      const itemsPayload = await itemsResponse.json();

      setFields(filtersPayload.fields ?? []);
      setItems(itemsPayload.items ?? []);
      setIsLoading(false);
    }

    loadData();
  }, []);

  const filteredItems = useMemo(
    () => items.filter((item) => matchesFilter(item, filterValues, fields)),
    [items, filterValues, fields]
  );

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(180deg, #eef2ff 0%, #f8fafc 100%)',
          py: { xs: 4, md: 8 }
        }}
      >
        <Container maxWidth="lg">
          <Paper sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, boxShadow: 6 }}>
            <Box sx={{ display: 'grid', gap: 4 }}>
              <Box>
                <Typography variant="h3" sx={{ fontWeight: 700 }} gutterBottom>
                  Dynamic Filter Component System
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Schema-driven filters dynamically render input controls and update results in real time.
                </Typography>
              </Box>

              {isLoading ? (
                <Box sx={{ py: 8, textAlign: 'center' }}>
                  <Typography variant="h6" color="text.secondary">
                    Loading filters and items…
                  </Typography>
                </Box>
              ) : (
                <>
                  <DynamicFilter
                    fields={fields}
                    values={filterValues}
                    onChange={setFilterValues}
                    onReset={() => setFilterValues(defaultValues)}
                  />

                  <Box sx={{ mb: 3, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      Filtered Items
                    </Typography>
                    <Chip label={`${filteredItems.length} item(s) found`} color="primary" />
                  </Box>

                  <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' } }}>
                    {filteredItems.map((item) => (
                      <Card key={item.id} sx={{ height: '100%', borderRadius: 3, boxShadow: 2 }}>
                        <CardContent>
                          <Box sx={{ display: 'grid', gap: 1.25 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {item.title}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              <Chip label={item.status} color="info" size="small" />
                              {item.featured && <Chip label="Featured" color="secondary" size="small" />}
                            </Box>
                            <Typography color="text.secondary">Tags: {item.tags.join(', ')}</Typography>
                            <Typography>Estimated hours: {item.hours}</Typography>
                            <Typography>Deadline: {item.deadline}</Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                </>
              )}
            </Box>
          </Paper>
        </Container>
      </Box>
    </>
  );
}

export default App;
