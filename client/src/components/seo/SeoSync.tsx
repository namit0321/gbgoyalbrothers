import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { absoluteUrl, metaEntries, safeJson, seoFor } from "@/lib/seo";

// Keeps the page title, description, share tags and Google data in step
// with the page being shown, after moving between pages in the browser.
export default function SeoSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = seoFor(pathname);
    const head = document.head;
    document.title = seo.title;

    for (const [attr, key, value] of metaEntries(seo)) {
      let tag = head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        head.appendChild(tag);
      }
      tag.content = value;
    }

    let canonical = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      head.appendChild(canonical);
    }
    canonical.href = absoluteUrl(seo.path);

    head.querySelectorAll("script[data-seo]").forEach((node) => node.remove());
    for (const data of seo.jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seo = "";
      script.textContent = safeJson(data);
      head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
