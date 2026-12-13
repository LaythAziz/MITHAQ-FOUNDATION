import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap {
 const base="https://mithaq-black.vercel.app";
 const routes=["","/about","/programs","/hawiyati","/news","/contact","/movement","/leadership","/history","/principles","/structure","/faq","/portal-guide","/portal"];
 return routes.map(route=>({url:base+route,lastModified:new Date(),changeFrequency:route===""?"weekly":"monthly",priority:route===""?1:route==="/portal"?0.4:0.75}));
}
