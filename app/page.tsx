import { About } from "@/components/home/About";
import { Clients } from "@/components/home/Clients";
import { Expertise } from "@/components/home/Expertise";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FinalCta } from "@/components/home/FinalCta";
import { GalleryReel } from "@/components/home/GalleryReel";
import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";

/**
 * The homepage. Each screen draws its photographs from one tone family:
 * the hero from stone and brass, Selected work from warm timber, the reel
 * from daylight and white marble. No photograph appears twice.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <GalleryReel />
      <Services />
      <Process />
      <Philosophy />
      <Expertise />
      <Clients />
      <Testimonials />
      <FinalCta />
    </>
  );
}
