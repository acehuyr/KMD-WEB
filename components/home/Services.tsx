"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES } from "@/content/services";
import { getPhoto } from "@/content/projects";
import { Photo } from "@/components/ui/Photo";
import { SplitWords } from "@/components/motion/SplitWords";

// One photograph per service, in SERVICES order, all warm-neutral so the
// swap between them stays calm.
const PHOTOS = ["shoe-gallery", "kitchen-burl-veneer", "reception-metal-screen"].map(getPhoto);

/**
 * All three services are always visible. On wide screens, pointing at a
 * service shows its photograph beside the list.
 */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="band-dark section" aria-labelledby="services-heading">
      <div className="wrapper services-grid">
        <div>
          <h2 id="services-heading" className="heading" data-reveal="words"><SplitWords text="Carpentry, contracting and design, from one team" /></h2>
          <div className="service-frame" aria-hidden="true">
            {PHOTOS.map((photo, index) => (
              <div key={photo.id} className={index === active ? "service-slide is-active" : "service-slide"}>
                <Photo photo={photo} sizes="(min-width: 768px) 45vw, calc(100vw - 48px)" className="h-full w-full" />
              </div>
            ))}
          </div>
          <p className="service-caption note mt-3" aria-hidden="true">{PHOTOS[active].caption}</p>
        </div>
        <div>
          {SERVICES.map((service, index) => (
            <article
              key={service.title}
              className={index === active ? "service is-active" : "service"}
              onPointerEnter={() => setActive(index)}
              aria-labelledby={`service-${index}`}
            >
              {/* Phones have no pointer to swap the shared photograph, so each service carries its own. */}
              <div className="service-photo"><Photo photo={PHOTOS[index]} sizes="calc(100vw - 48px)" className="aspect-[4/3] w-full" /></div>
              <h3 id={`service-${index}`} className="subheading">{service.title}</h3>
              <p className="body-copy">{service.description}</p>
              <ul className="service-tags" aria-label={`${service.title} includes`}>
                {service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
              </ul>
              <Link href={`/services/${service.slug}`} className="text-link service-more">More about {service.name.toLowerCase()}</Link>
            </article>
          ))}
          <Link href="/contact" className="button services-cta">Talk to us about your project</Link>
        </div>
      </div>
    </section>
  );
}
