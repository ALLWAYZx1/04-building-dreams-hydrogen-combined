import {index, route, type RouteConfig} from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("prezzure", "routes/prezzure.tsx"),
  route("prezzure-ai", "routes/prezzure_.chat.tsx"),
  route("api/chat", "routes/api.chat.ts"),
  route("robots.txt", "routes/[robots.txt].tsx"),
  route("sitemap.xml", "routes/[sitemap.xml].tsx"),
] satisfies RouteConfig;
