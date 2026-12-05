import { ARTICLES } from "@/lib/articles";
export default function sitemap() { const b = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const paths = ["", "/platform", "/mcp", "/market-scan", "/api", "/integrations", "/model-evaluation", "/pricing", "/about", "/contact", "/security", "/roadmap", "/articles", "/events", "/resource-library/case-studies", "/company/life-at-persuadeiq", "/company/corporate-responsibility", "/solutions/financial-services", "/solutions/retail", "/solutions/travel-hospitality", "/solutions/telecom", "/login", "/signup", ...ARTICLES.map((a) => `/articles/${a.slug}`)];
  return paths.map((p) => ({ url: b + p })); }
