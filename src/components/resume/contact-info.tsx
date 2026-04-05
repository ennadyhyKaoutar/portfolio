"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react"

export function ContactInfo() {
  const [active, setActive] = useState<string | null>(null)

  const toggle = (type: string) => {
    setActive(active === type ? null : type)
  }

  return (
    <div className="fixed left-0 top-0 h-screen w-20 bg-background border-r border-transparent flex flex-col items-center py-8 justify-between shadow-sm">
      
      {/* Top Icons */}
      <div className="flex flex-col gap-6 items-center">
        
        {/* Email */}
        <div className="relative">
          <button onClick={() => toggle("email")}>
            <Mail className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
          </button>

          {active === "email" && (
            <div className="absolute left-12 top-0 bg-background border border-border px-4 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap">
              ennadyhykaoutar@gmail.com
            </div>
          )}
        </div>

        {/* Phone */}
        <div className="relative">
          <button onClick={() => toggle("phone")}>
            <Phone className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
          </button>

          {active === "phone" && (
            <div className="absolute left-12 top-0 bg-background border border-border px-4 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap">
              +212 707790472
            </div>
          )}
        </div>

        {/* Location */}
        <div className="relative">
          <button onClick={() => toggle("location")}>
            <MapPin className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
          </button>

          {active === "location" && (
            <div className="absolute left-12 top-0 bg-background border border-border px-4 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap">
              Mohammedia, Morocco
            </div>
          )}
        </div>
      </div>

      {/* Bottom Social Icons */}
      <div className="flex flex-col gap-6 items-center">
        <a
          href="https://linkedin.com/in/kaoutar-ennadyhy"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
        </a>

        <a
          href="https://github.com/ennadyhyKaoutar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
        </a>
      </div>
    </div>
  )
}
