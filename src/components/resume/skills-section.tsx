import { Code2, Globe, Database, Brain, Wrench, Languages, Lightbulb } from "lucide-react"

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "Python", "C", "C++", "C#"],
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "FastAPI", "Node.js", "Spring Boot"],
  },
  {
    title: "Data Science",
    icon: Brain,
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "Keras"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "Oracle", "MySQL"],
  },
  {
    title: "GIS Tools",
    icon: Wrench,
    skills: ["ArcGIS", "QGIS"],
  },
  {
    title: "Tools & Environments",
    icon: Wrench,
    skills: ["Docker", "Git", "Google Colab", "VS Code", "Jupyter Notebook", "ArcGIS", "QGIS"],
  },
  {
    title: "Languages",
    icon: Languages,
    skills: ["Arabic (Native)", "French (Fluent)", "English (Intermediate)"],
  },
  {
    title: "Soft Skills",
    icon: Lightbulb,
    skills: ["Problem-solving", "Critical Thinking", "Teamwork", "Communication", "Creativity"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Code2 className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Skills</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGroups.map((group) => {
            const Icon = group.icon
            return (
              <div
                key={group.title}
                className="bg-card border border-border rounded-xl p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Icon className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground text-sm uppercase tracking-wide">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
