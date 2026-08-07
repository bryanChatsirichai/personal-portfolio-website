import { Contact } from "@/components/Contact/Contact";
import { Employment } from "@/components/Employment/Employment";
import { Experience } from "@/components/Experience/Experience";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { ProjectList } from "@/components/Projects/ProjectList";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { portfolio } from "@/data/portfolio";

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
        <Experience items={portfolio.experiences} />
        <Employment items={portfolio.employment} />
        <ProjectList items={portfolio.projects} />
        <Contact contact={portfolio.contact} />
      </main>
      <Footer name={portfolio.name} />
    </>
  );
}
