"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Button } from "@/components/ui/button"
import { ArrowRight, Github, ExternalLink } from "lucide-react"

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    // CTA section animation
    gsap.fromTo(
      ctaRef.current,
      { opacity: 0, y: 100, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    )

    // Button hover animations
    const buttons = document.querySelectorAll(".cta-button")
    buttons.forEach((button) => {
      button.addEventListener("mouseenter", () => {
        gsap.to(button, { scale: 1.05, duration: 0.3, ease: "back.out(1.7)" })
      })

      button.addEventListener("mouseleave", () => {
        gsap.to(button, { scale: 1, duration: 0.3, ease: "power2.out" })
      })
    })

    // Floating background elements
    gsap.to(".cta-bg-element", {
      y: -30,
      rotation: 5,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      stagger: 0.5,
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="cta-bg-element absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
        <div className="cta-bg-element absolute bottom-10 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
        <div className="cta-bg-element absolute top-1/2 left-1/4 w-16 h-16 bg-primary/5 rounded-full blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div ref={ctaRef} className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Ready to Build</span>
            <br />
            <span className="text-foreground">Something Amazing?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-2xl mx-auto">
            {"Take this code, customize it, and create your own masterpiece with TailwindCSS and GSAP!"}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              size="lg"
              className="cta-button bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg group"
            >
              <Github className="mr-3 w-6 h-6" />
              View on GitHub
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="cta-button border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg group bg-transparent"
            >
              <ExternalLink className="mr-3 w-6 h-6" />
              Live Demo
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="mt-12 p-6 glass-effect rounded-lg border border-border/50 max-w-2xl mx-auto">
            <p className="text-muted-foreground text-sm leading-relaxed">
              {"💡 "}
              <strong>Pro Tip:</strong>
              {" This project showcases the power of combining TailwindCSS utility classes with GSAP animations. "}
              {"Perfect for learning modern web development techniques!"}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
