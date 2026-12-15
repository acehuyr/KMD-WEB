import Link from "next/link";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { CaseStudyMeta } from "./CaseStudyMeta";
import { CaseStudyGallery } from "./CaseStudyGallery";
import type { CaseStudy } from "@/content/case-studies";
import { SplitWords } from "@/components/motion/SplitWords";

/** Data-driven case-study page; no per-project markup. */
export function CaseStudyTemplate({ study }: { study: CaseStudy }) {
  const metaItems = [
    { label: "Location", value: study.location },
    { label: "Project type", value: study.projectType },
    { label: "Area", value: study.area },
    { label: "Scope of work", value: study.scopeOfWork.join(", ") },
    { label: "Completed", value: study.completionYear },
  ];

  return (
    <article>
      <header className="wrapper page-head flex flex-col gap-10">
        <Link href="/projects" className="text-link note w-fit">Back to all projects</Link>
        <h1 className="display max-w-4xl" data-reveal="words-load"><SplitWords text={study.name} /></h1>
        <CaseStudyMeta items={metaItems} />
      </header>

      <div className="wrapper pb-16 lg:pb-20">
        <div className="aspect-[16/9] lg:aspect-[21/9]">
          <PhotoPlaceholder label={study.heroPhotoLabel} className="h-full w-full" />
        </div>
      </div>

      <div className="wrapper flex flex-col gap-14 pb-[var(--space-section)] lg:gap-20">
        <NarrativeSection label="Project overview" text={study.overview} />
        <NarrativeSection label="Design approach" text={study.designApproach} />
        <NarrativeSection label="Execution" text={study.execution} />
      </div>

      <div className="wrapper pb-[var(--space-section)]">
        <CaseStudyGallery blocks={study.gallery} />
      </div>

      <section aria-labelledby="case-study-cta-heading" className="band-dark section">
        <div className="wrapper flex flex-col items-start gap-8">
          <h2 id="case-study-cta-heading" className="heading max-w-2xl" data-reveal="words"><SplitWords text="Tell us about your own project and we will come back with a plan." /></h2>
          <Link href="/contact" className="button">Start a project</Link>
        </div>
      </section>
    </article>
  );
}

function NarrativeSection({ label, text }: { label: string; text: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[14rem_1fr] lg:gap-16">
      <h2 className="subheading">{label}</h2>
      <p className="body-copy">{text}</p>
    </div>
  );
}
