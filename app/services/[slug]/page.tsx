import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/home/FinalCta";
import { SplitWords } from "@/components/motion/SplitWords";
import { JsonLd } from "@/components/seo/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { getPhoto } from "@/content/projects";
import { getServicePage } from "@/content/service-pages";
import { SERVICES } from "@/content/services";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceGraph } from "@/lib/structured-data";

// No generateStaticParams: every page renders per request, because the root
// layout reads the request's one-time script code (app/layout.tsx).

const findService = (slug: string) => SERVICES.find((service) => service.slug === slug);

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  if (!findService(slug)) return {};
  const { title, intro, leadPhotoId } = getServicePage(slug);
  return pageMetadata({ title, description: intro, path: `/services/${slug}`, photoId: leadPhotoId });
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = findService(slug);
  if (!service) notFound();

  const page = getServicePage(slug);
  const lead = getPhoto(page.leadPhotoId);
  const side = getPhoto(page.sidePhotoId);

  return (
    <>
      <section aria-labelledby="service-heading" className="wrapper page-head trade-head">
        <nav aria-label="Breadcrumb" className="crumbs note">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">{service.name}</li>
          </ol>
        </nav>
        <h1 id="service-heading" className="display max-w-5xl" data-reveal="words-load"><SplitWords text={page.heading} /></h1>
        <p className="lede" data-reveal="fade">{page.intro}</p>
      </section>

      <figure className="wrapper trade-lead">
        <Photo photo={lead} eager sizes="(min-width: 1440px) 1344px, calc(100vw - 48px)" />
        <figcaption className="note mt-3">{lead.caption}</figcaption>
      </figure>

      <section aria-labelledby="scope-heading" className="wrapper section trade-scope">
        <figure>
          <div data-reveal="photo"><Photo photo={side} natural sizes="(min-width: 768px) 38vw, calc(100vw - 48px)" /></div>
          <figcaption className="note mt-3">{side.caption}</figcaption>
        </figure>
        <div>
          <h2 id="scope-heading" className="heading">{page.scopeHeading}</h2>
          <dl className="trade-list">
            {page.scope.map(({ name, text }) => <div key={name}><dt className="subheading">{name}</dt><dd>{text}</dd></div>)}
          </dl>
          <Link href="/#process" className="text-link">See how a project runs, in six stages</Link>
        </div>
      </section>

      <section aria-labelledby="questions-heading" className="wrapper section trade-questions">
        <h2 id="questions-heading" className="heading">{page.questionsHeading}</h2>
        <div>
          {page.questions.map(({ question, answer }) => (
            <article key={question}>
              <h3 className="subheading">{question}</h3>
              <p className="body-copy">{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="more-heading" className="band-dark section">
        <div className="wrapper trade-more">
          <h2 id="more-heading" className="body-copy">Our other services</h2>
          <ul>
            {SERVICES.filter((other) => other.slug !== slug).map((other) => (
              <li key={other.slug}>
                <Link href={`/services/${other.slug}`}>{other.name}</Link>
                <p className="body-copy">{other.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={serviceGraph(service, page)} />
    </>
  );
}
