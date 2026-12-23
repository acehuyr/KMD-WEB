import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/content/case-studies";
import { SITE_URL } from "@/lib/page-metadata";

const PAGES = ["", "/projects", "/about", "/careers", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...CASE_STUDIES.map((study) => `/projects/${study.slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
