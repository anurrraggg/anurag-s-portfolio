import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Languages & Core CS",
    description: "Foundations for building and reasoning about software",
    skills: ["C++", "Java", "SQL", "Data Structures and Algorithms", "OOP", "DBMS", "Computer Networks"],
    color: "bg-primary/10 text-primary border-primary/20",
  },
  {
    title: "Full-Stack Development",
    description: "Building responsive interfaces and connected services",
    skills: ["React.js", "HTML", "CSS", "Node.js", "Express.js", "REST APIs", "JWT Authentication", "MongoDB", "MySQL"],
    color: "bg-primary/10 text-primary border-primary/20",
  },
  {
    title: "AI & Developer Tools",
    description: "Exploring retrieval-based AI and practical development workflows",
    skills: ["LangChain", "LangGraph", "RAG", "Gemini API", "Prompt Engineering", "Git", "GitHub", "Postman", "Vercel", "Render"],
    color: "bg-primary/10 text-primary border-primary/20",
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-balance">What I work with</h2>
            <div className="w-16 h-0.5 bg-primary rounded-full" />
            <p className="text-muted-foreground max-w-2xl text-pretty leading-relaxed">
              These are the tools and technologies I&apos;ve grown comfortable with through projects, coursework, and
              countless hours of experimentation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="glass-card p-6 space-y-4 hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-primary">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className={category.color}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
