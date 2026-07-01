import { rest } from 'msw';
import { sampleFilters } from '../data/sampleFilters';
import { sampleItems } from '../data/sampleItems';

export const handlers = [
  rest.get('/api/filters', (_req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ fields: sampleFilters }));
  }),

  rest.get('/api/items', (_req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ items: sampleItems }));
  })
];
