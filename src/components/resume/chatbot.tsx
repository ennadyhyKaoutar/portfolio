import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Sparkles } from "lucide-react"

interface Message {
  role: "user" | "bot"
  content: string
  action?: string
}

const sectionKeywords: Record<string, { keywords: string[]; response: string }> = {
  profile: {
    keywords: ["profile", "about", "who", "introduction", "intro", "yourself", "kaoutar", "summary", "present"],
    response:
      "Kaoutar Ennadyhy is a Software Engineer and recently graduated from EHTP in Geomatic Information Systems. She's passionate about AI, data science, and web development. Let me take you to her profile!",
  },
  experience: {
    keywords: ["experience", "work", "intern", "internship", "job", "career", "bim", "mcs", "etafat", "cid"],
    response:
      "Kaoutar has completed 3 internships: BIM Development at CID (Rabat), Web Development at MCS Engineering (Mohammedia), and Photogrammetry at ETAFAT (Casablanca). Scrolling to experience!",
  },
  education: {
    keywords: ["education", "school", "university", "degree", "study", "ehtp", "baccalaureate", "deust", "formation"],
    response:
      "Kaoutar holds an Engineering Degree from EHTP (2022-2025), a DEUST in Math/CS/Physics (2020-2022), and a Scientific Baccalaureate. Let me show you!",
  },
  skills: {
    keywords: ["skill", "skills", "technology", "tech", "programming", "language", "tool", "framework", "react", "python", "java", "database"],
    response:
      "Kaoutar has skills in Java, Python, C++, React.js, Node.js, FastAPI, Spring Boot, data science libraries, PostgreSQL, MongoDB, and more. Here are her skills!",
  },
  projects: {
    keywords: ["project", "projects", "portfolio", "built", "developed", "3d", "facial", "pricing", "land"],
    response:
      "Kaoutar has built impressive projects including a Land Authorization Management System, 3D Monitoring with Sensors, Facial Expression Detection, and Dynamic Pricing Optimization. Check them out!",
  },
  certifications: {
    keywords: ["certification", "certifications", "certificate", "course", "bootcamp", "award", "club", "hackathon", "mckinsey", "deeplearning"],
    response:
      "Kaoutar has certifications in GenAI & ML (JobInTech), Data Cleaning with Pandas (365 Data Science), and Supervised ML from Stanford/Coursera. She also won 2nd place at a McKinsey hackathon! Here they are!",
  },
}

function getBotResponse(input: string): Message {
  const lower = input.toLowerCase()

  if (lower.match(/^(hi|hello|hey|bonjour|salut|salam)/)) {
    return {
      role: "bot",
      content:
        "Hello! I'm Kaoutar's resume assistant. Ask me about her experience, education, skills, projects, or certifications, and I'll navigate you right there!",
    }
  }

  for (const [sectionId, { keywords, response }] of Object.entries(sectionKeywords)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return {
        role: "bot",
        content: response,
        action: sectionId,
      }
    }
  }

  return {
    role: "bot",
    content:
      "I can help you navigate Kaoutar's resume! Try asking about her profile, experience, education, skills, projects, or certifications.",
  }
}

const quickActions = [
  { label: "Experience", query: "Show me her experience" },
  { label: "Skills", query: "What are her skills?" },
  { label: "Projects", query: "Show me her projects" },
  { label: "Education", query: "Tell me about her education" },
]

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content:
        "Hi! I'm Kaoutar's resume assistant. Ask me about any section and I'll navigate you there instantly!",
    },
  ])
  const [input, setInput] = useState("")
  const messagesEnd = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = (text?: string) => {
    const message = text || input.trim()
    if (!message) return

    const userMsg: Message = { role: "user", content: message }
    const botMsg = getBotResponse(message)

    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput("")

    if (botMsg.action) {
      setTimeout(() => {
        const el = document.getElementById(botMsg.action!)
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" })
          el.classList.add("section-highlight")
          setTimeout(() => {
            el.classList.remove("section-highlight")
          }, 2000)
        }
      }, 600)
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer ${
          open
            ? "bg-foreground text-background"
            : "bg-primary text-primary-foreground hover:scale-110 hover:shadow-xl"
        }`}
        aria-label={open ? "Close chat" : "Open chat assistant"}
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ animation: "slideUp 0.3s ease-out" }}>
          <style>{`
            @keyframes slideUp {
              from { opacity: 0; transform: translateY(16px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>

          <div className="bg-primary px-5 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary-foreground">Resume Navigator</h3>
              <p className="text-xs text-primary-foreground/70">Ask me anything about Kaoutar</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 max-h-80 flex flex-col gap-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-secondary text-secondary-foreground rounded-bl-md"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            <div ref={messagesEnd} />
          </div>

          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleSend(action.query)}
                  className="px-3 py-1.5 text-xs font-medium rounded-full border border-border text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-border p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a section..."
                className="flex-1 bg-secondary rounded-full px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
