import dynamic from "next/dynamic"

const ActivityCalendars = dynamic(
  () => import("./activity-calendars").then((m) => m.ActivityCalendars),
  { ssr: false }
)

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-balance">A bit about me</h2>
            <div className="w-16 h-0.5 bg-primary rounded-full animate-gentle-pulse" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                I&apos;m pursuing a B.Tech in Computer Science and Engineering at Pranveer Singh Institute of Technology, graduating in 2027. I&apos;m seeking software engineering roles where I can apply strong problem-solving skills and build useful, production-ready software.
              </p>

              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                My experience includes a Frontend Developer internship at RaySync Innovation LLP, where I built reusable React interfaces and integrated REST APIs across authentication, product management, and workflow automation.
              </p>
            </div>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed pt-0 md:pt-0">
                I enjoy building across the stack, from role-based dashboards and REST APIs to AI codebase assistants that retrieve context from GitHub repositories and ground their answers in source code.
              </p>

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-2">
                <h4 className="font-semibold text-primary">Highlights</h4>
                <p className="text-sm text-muted-foreground">
                  LeetCode rating above 1600 with 600+ problems solved, including Global Rank 865 in Biweekly Contest 166. Top 10 finalist among 500+ teams at the IIT Kharagpur Hackathon.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-2">
                <h4 className="font-semibold text-primary">Education</h4>
                <p className="text-sm text-muted-foreground">
                  B.Tech, Computer Science and Engineering - Pranveer Singh Institute of Technology, Kanpur (2023-2027).
                  Previously attended City Montessori School, Lucknow.
                </p>
              </div>
            </div>
          </div>
          <ActivityCalendars />
        </div>
      </div>
    </section>
  )
}
