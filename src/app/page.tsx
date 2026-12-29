import { About } from "@/components/About";
import { Chatbot } from "@/components/Chatbot";
import { Contact } from "@/components/Contact";
import { Ebay } from "@/components/Ebay";
import { Edge } from "@/components/Edge";
import { Opening } from "@/components/Opening";
import { Skills } from "@/components/Skills";
import { Thread } from "@/components/Thread";
import { Torque } from "@/components/Torque";
import { links } from "@/content/profile";

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Muhammad Imran",
    jobTitle: "Senior Software Engineer",
    description: "Tests AI features, chatbots and APIs, and builds test automation.",
    worksFor: [
      { "@type": "Organization", name: "Ahmed Abdullah Hamad Al Essa Company" },
      { "@type": "Organization", name: "ImrisEcom" },
    ],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Bahria University" },
    knowsAbout: ["LLM evaluation", "Chatbot testing", "Hallucination detection", "Test automation", "API testing", "React", "Next.js"],
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    sameAs: [links.linkedin, links.github],
  },
};

export default function Page() {
  const today = new Date();
  const now = today.getFullYear() + today.getMonth() / 12;
  return (
    <>
      <a className="skip" href="#chatbot">Skip the introduction</a>
      <Thread />
      <main>
        <Opening />
        <Chatbot />
        <Edge to="var(--ink)" />
        <Skills />
        <Edge to="var(--ink)" out />
        <Ebay />
        <Edge to="var(--field)" />
        <Torque />
        <Edge to="var(--field)" out />
        <About now={now} />
        <Edge to="var(--green)" />
        <Contact />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  );
}
