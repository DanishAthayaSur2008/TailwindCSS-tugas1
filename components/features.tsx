"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette, Zap, Smartphone, Code, Layers, Sparkles, Rocket, Brain, Star } from "lucide-react"

const features = [
  {
    icon: Palette,
    title: "Desain Memukau",
    description: "Dibuat dengan perhatian detail menggunakan prinsip desain modern dan utility classes TailwindCSS.",
    color: "text-blue-500",
  },
  {
    icon: Zap,
    title: "Performa Kilat",
    description: "Optimasi performa dengan animasi GSAP yang smooth tanpa mengorbankan kecepatan loading.",
    color: "text-yellow-500",
  },
  {
    icon: Smartphone,
    title: "Responsif Sempurna",
    description: "Pengalaman yang konsisten di semua perangkat dengan pendekatan mobile-first design.",
    color: "text-green-500",
  },
  {
    icon: Code,
    title: "Kode Bersih",
    description: "Struktur kode yang rapi dan mudah dipelihara mengikuti best practices modern.",
    color: "text-purple-500",
  },
  {
    icon: Layers,
    title: "Berbasis Komponen",
    description: "Arsitektur modular dengan komponen yang dapat digunakan ulang untuk skalabilitas.",
    color: "text-pink-500",
  },
  {
    icon: Sparkles,
    title: "Elemen Interaktif",
    description: "Interaksi pengguna yang menarik dengan transisi halus dan micro-animations yang delightful.",
    color: "text-cyan-500",
  },
  {
    icon: Rocket,
    title: "Teknologi Terdepan",
    description: "Dibangun dengan Next.js, TypeScript, TailwindCSS, dan GSAP untuk development modern.",
    color: "text-orange-500",
  },
  {
    icon: Brain,
    title: "Dibuat dengan AI",
    description: "Dikerjakan dengan passion dan perhatian detail untuk pengalaman pengguna yang luar biasa.",
    color: "text-red-500",
  },
  {
    icon: Star,
    title: "Kualitas Premium",
    description: "Implementasi berkualitas tinggi dengan animasi smooth dan interaksi yang dipoles sempurna.",
    color: "text-indigo-500",
  },
]

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    // Title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      },
    )

    // Cards stagger animation
    gsap.fromTo(
      ".feature-card",
      { opacity: 0, y: 100, scale: 0.8 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      },
    )

    // Hover animations for cards
    const cards = document.querySelectorAll(".feature-card")
    cards.forEach((card) => {
      const icon = card.querySelector(".feature-icon")

      card.addEventListener("mouseenter", () => {
        gsap.to(card, { scale: 1.05, duration: 0.3, ease: "power2.out" })
        gsap.to(icon, { scale: 1.2, rotation: 5, duration: 0.3, ease: "back.out(1.7)" })
      })

      card.addEventListener("mouseleave", () => {
        gsap.to(card, { scale: 1, duration: 0.3, ease: "power2.out" })
        gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3, ease: "power2.out" })
      })
    })
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-muted/30" id="features">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Fitur Unggulan</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {"Temukan apa yang membuat proyek ini istimewa dengan teknologi terdepan dan desain yang thoughtful."}
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="feature-card glass-effect border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 w-fit">
                    <Icon className={`feature-icon w-8 h-8 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
