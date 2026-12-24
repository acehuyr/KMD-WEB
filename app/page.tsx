import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { Clients } from "@/components/home/Clients";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { Process } from "@/components/home/Process";
import { RoomWalk } from "@/components/home/RoomWalk";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * The homepage. Each screen draws its photographs from one tone family:
 * the hero from stone and brass, Selected work from warm timber, the
 * walk past seven rooms from daylight and white marble. No photograph appears twice.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <RoomWalk />
      <Services />
      <Process />
      <Philosophy />
      <Clients />
      <Testimonials />
      <FinalCta />
    </>
  );
}
