import React from "react";
import { Head } from "vite-react-ssg";

/**
 * Centralised <head> management. Drop one <SEO ... /> at the top of each page.
 * Per-page props override the defaults below.
 *
 * NOTE: SITE_URL is a placeholder until a real domain is registered. Update it
 * (and the OG image) before going live.
 */

const SITE_URL = "https://midnightvending.co";
const SITE_NAME = "Midnight Vending";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

interface SEOProps {
  title: string;
  description: string;
  /** Path for canonical + og:url, e.g. "/" or "/contact". Leading slash required. */
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  rawTitle?: boolean;
}

export default function SEO({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  rawTitle = false,
}: SEOProps) {
  const url = `${SITE_URL}${path}`;
  const fullTitle =
    rawTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return (
    <Head>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}
