import { Contact } from "@/components/Contact/Contact";
import { Employment } from "@/components/Employment/Employment";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { ProjectList } from "@/components/Projects/ProjectList";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { Skills } from "@/components/Skills/Skills";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <a href="#bio" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero
          name={portfolio.name}
          title={portfolio.title}
          bio={portfolio.bio}
          location={portfolio.location}
          portrait={portfolio.portrait}
          portraitAlt={portfolio.portraitAlt}
        />
        <Employment items={portfolio.employment} />
        <ProjectList
          items={projects}
          maintenanceNotice={portfolio.projectsMaintenanceNotice}
          githubUrl={portfolio.contact.github}
        />
        <Skills items={portfolio.skills} />
        <Contact contact={portfolio.contact} />
      </main>
      <Footer name={portfolio.name} />
    </>
  );
}
