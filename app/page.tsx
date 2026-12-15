import { HomeHero } from "@/components/sections/home-hero";
import { Value } from "@/components/sections/value";
import { FeaturedWork } from "@/components/sections/featured-work";
import { HowIWork } from "@/components/sections/how-i-work";
import { Experience } from "@/components/sections/experience";
import { Story } from "@/components/sections/story";
import { Leadership } from "@/components/sections/leadership";
import { Contact } from "@/components/sections/contact";

/**
 * Home: dark hero → light body (value, work, how I work, experience)
 * → dark close (story, leadership, contact). The footer continues the dark close.
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <Value />
      <FeaturedWork />
      <HowIWork />
      <Experience />
      <Story />
      <Leadership />
      <Contact />
    </>
  );
}
