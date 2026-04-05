import { FolderOpen, Github, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Land Authorization Request Management System",
    description:
      "Designed and developed a full-stack web and mobile platform to centralize, track, and manage land authorization requests, improving administrative workflow efficiency and request transparency.",
    tech: ["React", "Flutter", "Spring Boot", "PostgreSQL"],
    repo: "https://github.com/ennadyhyKaoutar",
    demo: "#",
  },
  {
    title: "3D Monitoring with Simulated Sensors",
    description:
      "Built a real-time 3D monitoring application visualizing a building model with simulated environmental sensor data (temperature, humidity, CO₂), including historical data tracking and interactive graphical dashboards.",
    tech: ["React", "Three.js", "FastAPI", "PostgreSQL"],
    repo: "https://github.com/ennadyhyKaoutar",
    demo: "#",
  },
  {
    title: "Facial Expression Detection & Analysis",
    description:
      "Developed a computer vision tool for face detection, facial landmark extraction, and expression analysis using real-time image processing techniques.",
    tech: ["OpenCV", "NumPy", "MediaPipe"],
    repo: "https://github.com/ennadyhyKaoutar/Facial-Expression-Detection",
    demo: "#",
  },
  {
    title: "Dynamic Pricing Model Optimization",
    description:
      "Implemented and optimized a regression-based dynamic pricing model using gradient descent, including data preprocessing, performance comparison with Scikit-learn, and deployment through a REST API with a frontend interface.",
    tech: ["NumPy", "Pandas", "Scikit-learn", "Flask", "JavaScript"],
    repo: "https://github.com/ennadyhyKaoutar/Dynamic_Pricing_Model_Optimization1",
    demo: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 px-6 bg-secondary/40">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <FolderOpen className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-base font-semibold text-foreground text-pretty flex-1">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                      aria-label={`GitHub repository for ${project.title}`}
                      title="View source code"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                      aria-label={`Live demo for ${project.title}`}
                      title="View live demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
