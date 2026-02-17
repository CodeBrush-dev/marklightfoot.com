// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.marklightfoot.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.marklightfoot.com/","title_tag":"Fused Glass Fine and Decorative Art Oakland | Mark Lightfoot Artist","meta_description":"Oakland West Coast artist Mark Lightfoot creates fused glass, paintings and digital art. Explore contemporary, nature inspired artwork and California art for sale."},{"page_url":"https://www.marklightfoot.com/about","title_tag":"Nature Inspired Artwork & West Coast Artist | Mark Lightfoot","meta_description":"Discover West Coast artist Mark Lightfoot. His nature inspired artwork in fused glass, painting and digital art reflects a deep connection to light, color and form."},{"page_url":"https://www.marklightfoot.com/biography","title_tag":"West Coast Artist & California Art for Sale | Mark Lightfoot","meta_description":"Read the biography of West Coast artist Mark Lightfoot, an Oakland-based painter and glass artist with decades of exhibitions and California art for sale."},{"page_url":"https://www.marklightfoot.com/resume","title_tag":"Contemporary Art Sales Portfolio | Mark Lightfoot Artist","meta_description":"View Mark Lightfoot’s resume of exhibitions and teaching. An Oakland-based contemporary artist in painting, digital art and glass sculpture across the West Coast."},{"page_url":"https://www.marklightfoot.com/portfolio","title_tag":"Paintings and Glass Sculpture Portfolio | Mark Lightfoot","meta_description":"Browse the contemporary art sales portfolio of Oakland artist Mark Lightfoot, featuring nature inspired paintings, fused glass sculpture and digital works."},{"page_url":"https://www.marklightfoot.com/fused-glass","title_tag":"Fused Glass Fine and Decorative Art Oakland | Mark Lightfoot","meta_description":"Explore fused glass fine and decorative art by Oakland artist Mark Lightfoot, including sculptural and functional kiln fired glass inspired by nature and light."},{"page_url":"https://www.marklightfoot.com/paintings","title_tag":"Nature Inspired Paintings and Glass Sculpture | Mark Lightfoot","meta_description":"Discover land, seascape, abstract and dimensional paintings by Oakland West Coast artist Mark Lightfoot, alongside complementary glass sculpture series."},{"page_url":"https://www.marklightfoot.com/digital-art","title_tag":"Digital Art Oakland & Contemporary Portfolio | Mark Lightfoot","meta_description":"View digital art by Oakland artist Mark Lightfoot. Nature inspired, contemporary compositions that extend his painting and glass practice into digital media."},{"page_url":"https://www.marklightfoot.com/commissions","title_tag":"Art Commissions Oakland and California | Mark Lightfoot Artist","meta_description":"Commission custom fused glass, paintings and digital art from Oakland West Coast artist Mark Lightfoot for your home or business across Oakland and California."}],"keywords":["Fused Glass Fine and Decorative Art Oakland","Mark Lightfoot Artist","California Art for Sale","Nature Inspired Artwork","Digital Art Oakland","Paintings and Glass Sculpture","West Coast Artist","Decorative Art California","Art Commissions Oakland and California","Contemporary Art Sales Portfolio"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.marklightfoot.com/#website",
  "url": "https://www.marklightfoot.com/",
  "name": "Mark Lightfoot",
  "description": "Fused glass, painting and digital art by Oakland, California artist Mark Lightfoot.",
  "publisher": {
    "@type": "Person",
    "@id": "https://www.marklightfoot.com/#person",
    "name": "Mark Lightfoot",
    "description": "Artist working in fused glass, painting and digital art, exhibiting in Michigan, Washington, British Columbia and California, and based in Oakland, California.",
    "image": "https://static.wixstatic.com/media/f43ad3_f3e24d23f46946159fb95c5eb6a119c6%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/f43ad3_f3e24d23f46946159fb95c5eb6a119c6%7Emv2.jpg",
    "jobTitle": "Artist",
    "url": "https://www.marklightfoot.com/",
    "sameAs": [
      "https://www.marklightfoot.com/quality_auto/0fdef751204647a3bbd7eaa2827ed4f9.png",
      "https://www.marklightfoot.com/quality_auto/01c3aff52f2a4dffa526d7a9843d46ea.png",
      "https://www.marklightfoot.com/quality_auto/11062b_6812f653a18745b18e4db5b3564831a6~mv2.png"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Oakland",
      "addressRegion": "CA",
      "addressCountry": "US"
    }
  },
  "inLanguage": "en",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.marklightfoot.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
