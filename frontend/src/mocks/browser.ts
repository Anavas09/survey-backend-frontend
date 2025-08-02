import { http } from 'msw';
import { setupWorker } from 'msw/browser';

import surveys from './data';

export const worker = setupWorker(
  http.get('/api/surveys', () => {
    return new Response(JSON.stringify(surveys), { status: 200 });
  })
);
