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
 * All three services are always visible. Pointing at a service shows its
 * photograph, so the only motion here answers the reader's pointer.
 */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="band-dark section" aria-labelledby="services-heading">
      <div className="wrapper services-grid">
        <div>
          <h2 id="services-heading" className="heading" data-reveal="words"><SplitWords text="We offer three services, and one team is responsible for all of them." /></h2>
          <div className="service-frame">
            {PHOTOS.map((photo, index) => (
              <div key={photo.id} className={index === active ? "service-slide is-active" : "service-slide"} aria-hidden={index !== active}>
                <Photo photo={photo} sizes="(min-width: 768px) 45vw, calc(100vw - 48px)" className="h-full w-full" />
              </div>
            ))}
          </div>
          <p className="note mt-3">{PHOTOS[active].caption}</p>
        </div>
        <div>
          {SERVICES.map((service, index) => (
            <article
              key={service.title}
              className={index === active ? "service is-active" : "service"}
              onPointerEnter={() => setActive(index)}
              aria-labelledby={`service-${index}`}
            >
              <h3 id={`service-${index}`} className="subheading">{service.title}</h3>
              <p className="body-copy">{service.description}</p>
              <ul className="service-tags" aria-label={`${service.title} includes`}>
                {service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
              </ul>
            </article>
          ))}
          <Link href="/contact" className="button services-cta">Talk to us about your project</Link>
        </div>
      </div>
    </section>
  );
}
