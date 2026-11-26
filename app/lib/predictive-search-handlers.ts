import {createPredictiveSearchServerHandlers} from '@shopify/hydrogen';

// Mirrors the types the full /search page queries in app/routes/search.tsx,
// so suggestions never offer what the fallback page cannot show.
export const predictiveSearchHandlers = createPredictiveSearchServerHandlers({
  types: ['PRODUCT', 'COLLECTION', 'PAGE', 'ARTICLE', 'QUERY'],
  rateLimitHandling: 'response',
});
