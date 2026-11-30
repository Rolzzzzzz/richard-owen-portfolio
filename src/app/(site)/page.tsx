import { Hero } from "@/components/home/hero";
import { Work } from "@/components/home/work";
import { About } from "@/components/home/about";
import { Skills } from "@/components/home/skills";
import { Journey } from "@/components/home/journey";
import { Contact } from "@/components/home/contact";
import { getLang } from "@/lib/lang-server";
import { getExperiences, getProjects, getSkillGroups } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const lang = await getLang();
  const [projects, experiences, skills] = await Promise.all([getProjects(lang), getExperiences(lang), getSkillGroups(lang)]);

  return (
    <>
      <Hero />
      <Work projects={projects} />
      <About />
      <Skills groups={skills} />
      <Journey entries={experiences} />
      <Contact />
    </>
  );
}
