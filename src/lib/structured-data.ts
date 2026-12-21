import { NAP, NAP_ZALO_URL } from "@/content/nap";
import { PLAN_TIERS, formatPlanPrice } from "@/content/pricing";
import {
  HOME_DESCRIPTION,
  SITE_EMAIL,
  SITE_LOGO_PATH,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

function organizationId() {
  return `${SITE_URL}/#organization`;
}

function websiteId() {
  return `${SITE_URL}/#website`;
}

function softwareId() {
  return `${SITE_URL}/#software`;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl(SITE_LOGO_PATH),
    email: SITE_EMAIL,
    telephone: NAP.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: NAP.streetAddress,
      addressLocality: NAP.addressLocality,
      addressRegion: NAP.addressRegion,
      addressCountry: NAP.addressCountry,
    },
    sameAs: [NAP.youtube],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: NAP.phone,
        contactType: "customer support",
      },
      {
        "@type": "ContactPoint",
        url: NAP_ZALO_URL,
        contactType: "customer support",
        name: "Zalo",
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "vi",
    publisher: { "@id": organizationId() },
  };
}

function planOffer(plan: (typeof PLAN_TIERS)[number]) {
  const formatted = formatPlanPrice(plan);
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    name: plan.name,
    url: absoluteUrl("/bang-gia"),
    priceCurrency: "VND",
    description: [
      formatted.primary + (formatted.primarySuffix ?? ""),
      formatted.secondary,
      "Giá niêm yết chưa bao gồm VAT (nếu có)",
    ]
      .filter(Boolean)
      .join(" "),
  };

  if (plan.monthlyVnd !== null) {
    offer.price = String(plan.monthlyVnd);
  }

  return offer;
}

export function softwareApplicationJsonLd() {
  const pricedPlans = PLAN_TIERS.filter(plan => plan.monthlyVnd !== null);
  const monthlyPrices = pricedPlans.map(plan => plan.monthlyVnd as number);

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": softwareId(),
    name: SITE_NAME,
    url: SITE_URL,
    description: HOME_DESCRIPTION,
    applicationCategory: ["BusinessApplication", "MedicalApplication"],
    operatingSystem: "Web",
    publisher: { "@id": organizationId() },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "VND",
      lowPrice: String(Math.min(...monthlyPrices)),
      highPrice: String(Math.max(...monthlyPrices)),
      offerCount: PLAN_TIERS.length,
      offers: PLAN_TIERS.map(planOffer),
    },
    // TODO(Hermes): chính sách "miễn phí năm đầu" (DU-KIEN-CHU-SITE.md, 21/12/2026) chưa có trên trang và còn thiếu điều kiện/gói/giá năm 2 — chưa đưa vào offers.
    // TODO(Hermes): aggregateRating — không thêm vì site không có đánh giá thật.
  };
}

export function faqPageJsonLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(item => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
