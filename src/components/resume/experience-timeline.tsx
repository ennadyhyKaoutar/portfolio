import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "BIM Development Intern",
    company: "CID",
    location: "Rabat, Morocco",
    period: "Feb. - Jun. 2025",
    description:
      "Designed and implemented an augmented reality solution allowing construction teams to overlay BIM 3D models onto real-world structures in real time, enhancing project visualization, coordination, and construction accuracy.",
    tech: ["Unity", "C#", "React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Web Development Intern",
    company: "MCS Engineering",
    location: "Mohammedia, Morocco",
    period: "Jul. - Aug. 2024",
    description:
      "Built a full-stack monitoring system for pipeline operators, integrating real-time GPS tracking and automated alerts to monitor field activities, verify route compliance, and improve incident response and operational visibility.",
    tech: ["React", "Node.js", "Python", "MongoDB", "MySQL"],
  },
  {
    title: "Photogrammetry Intern",
    company: "ETAFAT",
    location: "Casablanca, Morocco",
    period: "Jul. 2023",
    description:
      "Observed and assisted in aerial imagery processing workflows for 3D terrain model generation, gaining hands-on exposure to photogrammetry and spatial analysis techniques.",
    tech: ["Erdas Imagine"],
  },
]

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Experience</h2>
        </div>

        <div className="relative ml-5">
          <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-linear-to-b from-primary via-primary/40 to-transparent" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-10">
                <div className="absolute left-0 top-2 w-3.5 h-3.5 rounded-full bg-primary -translate-x-[6.5px] ring-4 ring-background shadow-sm" />

                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <span className="text-sm font-mono text-primary font-medium bg-primary/5 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {exp.company} &mdash; {exp.location}
                  </p>
                  <p className="text-foreground/80 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
