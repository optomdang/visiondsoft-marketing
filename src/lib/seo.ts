import type { Metadata } from "next";
import {
  OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
} from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Use when the document title must ignore the layout title template. */
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const documentTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      url,
      title: documentTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: documentTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
