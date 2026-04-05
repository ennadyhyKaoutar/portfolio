"use client"

import React from "react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-center mb-12">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Description */}
          <div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I am a Geomatic Information Systems engineer graduate from EHTP,
              passionate about artificial intelligence and data science. I enjoy building intelligent and
              interactive systems combining software engineering,
              geospatial technologies.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My goal is to contribute to innovative projects in AI-driven
              solutions, smart infrastructure, and data analytics.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-xl border text-center shadow-sm">
              <h3 className="text-3xl font-bold text-primary">5+</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Projects Completed
              </p>
            </div>

            <div className="bg-card p-6 rounded-xl border text-center shadow-sm">
              <h3 className="text-3xl font-bold text-primary">3</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Internships
              </p>
            </div>

            <div className="bg-card p-6 rounded-xl border text-center shadow-sm">
              <h3 className="text-3xl font-bold text-primary">10+</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Technologies Used
              </p>
            </div>

            <div className="bg-card p-6 rounded-xl border text-center shadow-sm">
              <h3 className="text-3xl font-bold text-primary">AI</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Focus Area
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
