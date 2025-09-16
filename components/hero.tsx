"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code2, Palette, Zap } from "lucide-react"

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const floatingElementsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return

    // Hero content animation timeline
    const tl = gsap.timeline({ delay: 0.5 })

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 100, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" },
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.6",
      )
      .fromTo(
        buttonsRef.current?.children,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.2, ease: "back.out(1.7)" },
        "-=0.4",
      )

    // Floating elements animation
    gsap.to(".floating-icon", {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      stagger: 0.5,
    })

    // Continuous rotation for code icons
    gsap.to(".rotate-icon", {
      rotation: 360,
      duration: 12,
      repeat: -1,
      ease: "none",
    })

    // Background gradient animation
    gsap.to(".hero-bg", {
      backgroundPosition: "200% center",
      duration: 20,
      repeat: -1,
      ease: "none",
    })
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      id="home"
    >
      {/* Animated Background */}
      <div className="hero-bg absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 bg-[length:400%_400%]"></div>

      {/* Floating Elements */}
      <div ref={floatingElementsRef} className="absolute inset-0 pointer-events-none">
        <Code2 className="rotate-icon floating-icon absolute top-20 left-10 w-6 h-6 text-primary/30" />
        <Zap className="floating-icon absolute top-40 right-20 w-8 h-8 text-secondary/40" />
        <Palette className="floating-icon absolute bottom-40 left-20 w-7 h-7 text-primary/25" />
        <Code2 className="rotate-icon floating-icon absolute bottom-20 right-10 w-5 h-5 text-secondary/35" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Nyoba</span>
            <br />
            <span className="text-foreground">TailwindCSS</span>
            <br />
            <span className="gradient-text">& Animasi GSAP</span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto"
          >
            {"Menggabungkan kekuatan utility-first CSS dengan animasi yang memukau. "}
            {"Dibuat dengan semangat belajar dan eksplorasi teknologi web modern."}
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg group"
            >
              Jelajahi Fitur
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg bg-transparent"
            >
              Lihat Source Code
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { number: "100%", label: "Utility Classes" },
              { number: "∞", label: "Kreativitas" },
              { number: "🎨", label: "Eksplorasi" },
            ].map((stat, index) => (
              <div key={index} className="animate-on-load text-center p-4 rounded-lg glass-effect">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
