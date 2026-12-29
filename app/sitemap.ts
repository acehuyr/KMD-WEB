import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/content/case-studies";
import { SERVICES } from "@/content/services";
import { SITE_URL } from "@/lib/page-metadata";

const PAGES = ["", "/projects", "/about", "/careers", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES,
    ...SERVICES.map((service) => `/services/${service.slug}`),
    ...CASE_STUDIES.map((study) => `/projects/${study.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
