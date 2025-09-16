"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

const stats = [
  { number: 98, suffix: "%", label: "Performance Score", color: "text-green-500" },
  { number: 50, suffix: "+", label: "Components", color: "text-blue-500" },
  { number: 100, suffix: "%", label: "Responsive", color: "text-purple-500" },
  { number: 0, suffix: "ms", label: "Load Time", color: "text-orange-500" },
]

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    // Animate numbers counting up
    stats.forEach((stat, index) => {
      const element = document.querySelector(`.stat-number-${index}`)
      if (!element) return

      gsap.fromTo(
        element,
        { textContent: 0 },
        {
          textContent: stat.number,
          duration: 2,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    // Animate stat cards
    gsap.fromTo(
      ".stat-card",
      { opacity: 0, y: 50, scale: 0.8 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    )
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Impressive Numbers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {"See the impact of modern web development with TailwindCSS and GSAP."}
          </p>
        </div>

        <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card text-center p-6 rounded-lg glass-effect border border-border/50 hover:border-primary/50 transition-all duration-300"
            >
              <div className="mb-4">
                <span className={`stat-number-${index} text-4xl md:text-5xl font-bold ${stat.color}`}>0</span>
                <span className={`text-2xl md:text-3xl font-bold ${stat.color}`}>{stat.suffix}</span>
              </div>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
