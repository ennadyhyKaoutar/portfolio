import { useEffect, useState } from "react"
import { NavBar } from "@/components/resume/nav-bar"
import { HomeSection } from "@/components/resume/home-section"
import { ExperienceTimeline } from "@/components/resume/experience-timeline"
import { EducationTimeline } from "@/components/resume/education-timeline"
import { SkillsSection } from "@/components/resume/skills-section"
import { ProjectsSection } from "@/components/resume/projects-section"
import { CertificationsSection } from "@/components/resume/certifications-section"
import { Chatbot } from "@/components/resume/chatbot"
import { ContactInfo } from "./components/resume/contact-info"
import { AboutSection } from "./components/resume/AboutSection"

const sectionIds = ["profile", "experience", "education", "skills", "projects", "certifications"]

export function App() {
  const [activeSection, setActiveSection] = useState("profile")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          const top = visible.reduce((a, b) =>
            a.intersectionRatio > b.intersectionRatio ? a : b
          )
          setActiveSection(top.target.id)
        }
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <NavBar activeSection={activeSection} />

      <main>
        <ContactInfo />
        <HomeSection />
        <div className="max-w-5xl mx-auto">
          <div className="h-px bg-border" />
        </div>
        <AboutSection />
        <ExperienceTimeline />
        <div className="max-w-5xl mx-auto">
          <div className="h-px bg-border" />
        </div>
        <EducationTimeline />
        <ProjectsSection />
        <SkillsSection />
        <div className="max-w-5xl mx-auto">
          <div className="h-px bg-border" />
        </div>
        <CertificationsSection />
      </main>

      <footer className="border-t border-border py-10 px-6 text-center">
        <p className="text-sm text-muted-foreground">
          Kaoutar Ennadyhy &middot; Software Engineer &middot; Mohammedia, Morocco
        </p>
      </footer>

      <Chatbot />
    </div>
  )
}
