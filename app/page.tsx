"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextPlugin } from "gsap/TextPlugin"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Interactive from "@/components/interactive"
import Stats from "@/components/stats"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, TextPlugin)
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Set initial states
    gsap.set(".animate-on-load", { opacity: 0, y: 50 })

    // Main page load animation
    const tl = gsap.timeline()

    tl.to(".animate-on-load", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
    })

    // Smooth scroll behavior
    gsap.to(window, {
      scrollTo: { y: 0 },
      duration: 0.1,
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <Interactive />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
