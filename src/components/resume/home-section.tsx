import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react"

export function HomeSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-6 shadow-lg mx-auto">
          <span className="text-3xl font-bold text-primary-foreground">KE</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
          Kaoutar Ennadyhy
        </h1>

        <p className="text-xl md:text-2xl text-primary font-semibold mt-3">
          Software Engineer | AI & Data Enthusiast
        </p>

        <p className="text-muted-foreground mt-5 max-w-2xl mx-auto leading-relaxed">
          Building intelligent systems that combine software engineering,
          data science, and 3D technologies.
        </p>
      </div>
    </section>
  )
}

