import { GraduationCap } from "lucide-react"

const education = [
  {
    degree: "Engineering Degree in Geomatic Information Systems",
    school: "Hassania School of Public Works (EHTP)",
    location: "Casablanca",
    period: "2022 - 2025",
  },
  {
    degree: "DEUST in Mathematics, Computer Science and Physics",
    school: "Faculty of Sciences and Techniques",
    location: "Mohammedia",
    period: "2020 - 2022",
  },

]

export function EducationTimeline() {
  return (
    <section id="education" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Education</h2>
        </div>

        <div className="relative ml-5">
          <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-linear-to-b from-primary via-primary/40 to-transparent" />

          <div className="flex flex-col gap-8">
            {education.map((edu, index) => (
              <div key={index} className="relative pl-10">
                <div className="absolute left-0 top-2 w-3.5 h-3.5 rounded-full bg-primary -translate-x-[6.5px] ring-4 ring-background shadow-sm" />

                <div className="bg-card border border-border rounded-xl p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <span className="text-sm font-mono text-primary font-medium bg-primary/5 px-3 py-1 rounded-full">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {edu.school} &mdash; {edu.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
