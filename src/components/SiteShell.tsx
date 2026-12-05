import { Header } from "./Header"; import { Footer } from "./Footer";
export function SiteShell({ children }: { children: React.ReactNode }) { return (<><Header /><main className="pt-24">{children}</main><Footer /></>); }
