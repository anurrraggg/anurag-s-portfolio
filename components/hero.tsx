"use client"

import { Button } from "@/components/ui/button"
import { CircularPhotoFrame } from "@/components/circular-photo-frame"
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react"
import { useState } from "react"
import dynamic from "next/dynamic"

const SceneBackground = dynamic(
  () => import("@/components/scene-background").then((m) => m.SceneBackground),
  { ssr: false }
)

export function Hero() {
  const [isHovered, setIsHovered] = useState(false)

  const scrollToAbout = () => {
    const element = document.getElementById("about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-4">
      <SceneBackground />
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-muted-foreground font-mono text-sm animate-gentle-pulse">Hey there, I&apos;m</p>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance">Anurag Pandey</h1>
            </div>

            <p className="text-xl lg:text-2xl text-foreground font-medium text-balance">
              Computer Science undergraduate and SDE candidate building full-stack and AI-powered products.
            </p>

            <p className="text-lg text-muted-foreground max-w-lg text-pretty leading-relaxed">
              I build production-style applications with React, Node.js, Express, and MongoDB, and explore AI systems with LangChain, LangGraph, and RAG. I also enjoy solving algorithmic problems and competing on LeetCode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button
              onClick={scrollToAbout}
              size="lg"
              className="group interactive-card"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              See my work
              <ArrowDown
                className={`ml-2 h-4 w-4 transition-transform duration-300 ${isHovered ? "translate-y-1" : ""}`}
              />
            </Button>
            <Button asChild size="lg" variant="outline" className="interactive-card">
              <a href="/Anurag-Pandey-Resume.pdf" download="Anurag-Pandey-Resume.pdf">
                Download Resume
                <Download className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/anurrraggg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="hover:text-primary transition-colors duration-300">
                  <Github className="h-5 w-5" />
                </Button>
              </a>



              <a
                href="https://www.linkedin.com/in/anurrraggg/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:text-primary transition-colors duration-300"
                >
                  <Linkedin className="h-5 w-5" />
                </Button>
              </a>

              <a
                href="mailto:anuragpandey945028@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:text-primary transition-colors duration-300"
                >
                  <Mail className="h-5 w-5" />
                </Button>
              </a>

            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <CircularPhotoFrame />
        </div>
      </div>
    </section>
  )
}
