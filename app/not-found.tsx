import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { getPhoto } from "@/content/projects";

export const metadata: Metadata = { title: "Page not found" };

const PHOTO = getPhoto("corridor-fitted-joinery");

export default function NotFound() {
  return (
    <section className="wrapper page-head lost" aria-labelledby="lost-heading">
      <div>
        <h1 id="lost-heading" className="display">There is no page at this address.</h1>
        <p className="lede">The link may be old or mistyped. Our photographs, services and contact details are all still here.</p>
        <div className="hero-actions">
          <Link href="/projects" className="button">View our projects</Link>
          <Link href="/" className="button-outline">Go to the home page</Link>
        </div>
      </div>
      <Photo photo={PHOTO} eager natural sizes="(min-width: 768px) 32vw, 340px" />
    </section>
  );
}
