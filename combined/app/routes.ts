import {index, route, type RouteConfig} from '@react-router/dev/routes';
export default [
  index('routes/_index.tsx'),
  route('prezzure', 'routes/prezzure.tsx'),
  route('prezzure/chat', 'routes/prezzure_.chat.tsx'),
  route('api/chat', 'routes/api.chat.ts'),
  route('original', 'routes/original.tsx'),
  route('original/prezzure', 'routes/original_.prezzure.tsx'),
] satisfies RouteConfig;
