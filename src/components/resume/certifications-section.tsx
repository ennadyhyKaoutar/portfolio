import { Award, Trophy } from "lucide-react"

const certifications = [
  {
    title: "GenAI & Machine Learning Bootcamp",
    issuer: "JobInTech & Geeks Institute",
    date: "Nov. 2025 - Feb. 2026",
  },
  {
    title: "Data Cleaning & Preprocessing with Pandas",
    issuer: "365 Data Science",
    date: "Nov. 2024",
  },
  {
    title: "Supervised Machine Learning",
    issuer: "DeepLearning.AI (Stanford University, Coursera)",
    date: "Nov. 2024",
  },
]

const clubsAndAwards = [
  {
    title: "Head of Media, Hassania GeoIT Club",
    period: "2023 - 2024",
    details: null as string | null,
  },
  {
    title: "Strategy Consulting Hackathon - 2nd Prize",
    period: "Dec. 2024",
    details: "McKinsey & UM6P",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Certifications</h2>
          </div>

          <div className="flex flex-col gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="bg-card border border-border rounded-xl p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-primary mt-2 shrink-0" />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                    <h3 className="font-semibold text-foreground">{cert.title}</h3>
                    <span className="text-sm font-mono text-primary bg-primary/5 px-3 py-1 rounded-full">{cert.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Clubs & Awards</h2>
          </div>

          <div className="flex flex-col gap-4">
            {clubsAndAwards.map((item) => (
              <div
                key={item.title}
                className="bg-card border border-border rounded-xl p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-primary mt-2 shrink-0" />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <span className="text-sm font-mono text-primary bg-primary/5 px-3 py-1 rounded-full">{item.period}</span>
                  </div>
                  {item.details && (
                    <p className="text-sm text-muted-foreground mt-1">{item.details}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
