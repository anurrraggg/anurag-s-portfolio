"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, MapPin, Github, Linkedin, Instagram, Coffee, Phone } from "lucide-react"

export function Contact() {
  const [status, setStatus] = useState<string | null>(null)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const email = String(form.get("email") ?? "").trim()
    const subject = String(form.get("subject") ?? "").trim()
    const message = String(form.get("message") ?? "").trim()

    if (!name || !email || !subject || !message) {
      setStatus("Please complete every field before sending.")
      return
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    window.location.href = `mailto:anuragpandey945028@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus("Your email app should open with the message ready to send.")
    event.currentTarget.reset()
  }

  return (
    <section id="contact" className="py-20 px-4 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-balance">Let&apos;s Connect</h2>
            <div className="w-16 h-0.5 bg-primary rounded-full" />
            <p className="text-muted-foreground max-w-2xl text-pretty leading-relaxed">
              I&apos;m always down for those conversations that start with &quot;what if we could...&quot; and end up lasting way longer than planned. Whether you&apos;re working on something cool, want to debate where AI is really headed, or just need someone who gets genuinely excited about a clever piece of code I&apos;d love to connect. Some of my best ideas have come from random conversations with people who think differently than I do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="glass-card p-6 space-y-4">
                <h3 className="text-xl font-semibold text-primary">Reach out</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a className="hover:text-primary transition-colors" href="mailto:anuragpandey945028@gmail.com">anuragpandey945028@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a className="hover:text-primary transition-colors" href="tel:+917268955274">+91 7268955274</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Lucknow, India</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Coffee className="h-5 w-5 text-primary" />
                    <span>Always up for coffee chats</span>
                  </div>
                </div>
              </Card>

              <Card className="glass-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-primary">Find me online</h3>
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider">Socials</Badge>
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/anurrraggg" target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" className="hover:text-primary transition-all duration-300 hover:scale-110">
                      <Github className="h-5 w-5" />
                    </Button>
                  </a>
                  <a href="https://www.instagram.com/anurrraggg/" target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" className="hover:text-primary transition-all duration-300 hover:scale-110">
                      <Instagram className="h-5 w-5" />
                    </Button>
                  </a>
                  <a href="https://www.linkedin.com/in/anurrraggg/" target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="icon" className="hover:text-primary transition-all duration-300 hover:scale-110">
                      <Linkedin className="h-5 w-5" />
                    </Button>
                  </a>
                </div>
              </Card>

            </div>

            <Card className="glass-card p-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-primary">Send me a message</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <Input name="name" placeholder="Your name" required />
                    <Input name="email" placeholder="Your email" type="email" required />
                  </div>
                  <Input name="subject" placeholder="What's this about?" required />
                  <Textarea name="message" placeholder="Tell me more..." rows={4} required />
                  <Button type="submit" className="w-full hover:bg-primary hover:text-primary-foreground">
                    Send Message
                  </Button>
                  {status && <p role="status" className="text-sm text-muted-foreground">{status}</p>}
                </form>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
