"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Pause, RotateCcw, Zap } from "lucide-react"

export default function Interactive() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const animationRef = useRef<gsap.core.Timeline | null>(null)
  const ballsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !ballsRef.current) return

    // Section entrance animation
    gsap.fromTo(
      ".interactive-title",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".interactive-title",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    )

    gsap.fromTo(
      ".interactive-content",
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".interactive-content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    )

    // Create the interactive animation
    const balls = ballsRef.current.children
    animationRef.current = gsap.timeline({ paused: true, repeat: -1 })

    animationRef.current
      .to(balls[0], { x: 200, rotation: 360, duration: 2, ease: "power2.inOut" })
      .to(balls[1], { y: -100, scale: 1.5, duration: 1.5, ease: "bounce.out" }, "-=1.5")
      .to(balls[2], { rotation: 720, scale: 0.5, duration: 2, ease: "power2.inOut" }, "-=2")
      .to(balls[3], { x: -150, y: -50, duration: 1.8, ease: "elastic.out(1, 0.3)" }, "-=1.8")
      .to(balls, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: "power2.inOut" })
  }, [])

  const toggleAnimation = () => {
    if (!animationRef.current) return

    if (isPlaying) {
      animationRef.current.pause()
      gsap.to(".play-button", { scale: 1.1, duration: 0.2, ease: "back.out(1.7)" })
    } else {
      animationRef.current.play()
      gsap.to(".play-button", { scale: 1, duration: 0.2, ease: "power2.out" })
    }
    setIsPlaying(!isPlaying)
  }

  const resetAnimation = () => {
    if (!animationRef.current) return

    animationRef.current.restart()
    setIsPlaying(true)

    // Button feedback
    gsap.to(".reset-button", {
      scale: 0.9,
      duration: 0.1,
      ease: "power2.out",
      onComplete: () => {
        gsap.to(".reset-button", { scale: 1, duration: 0.2, ease: "back.out(1.7)" })
      },
    })
  }

  const createRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ripple = document.createElement("div")
    ripple.className = "absolute rounded-full bg-primary/30 pointer-events-none"
    ripple.style.left = x + "px"
    ripple.style.top = y + "px"
    ripple.style.transform = "translate(-50%, -50%)"

    e.currentTarget.appendChild(ripple)

    gsap.fromTo(
      ripple,
      { width: 0, height: 0, opacity: 1 },
      {
        width: 200,
        height: 200,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => ripple.remove(),
      },
    )
  }

  return (
    <section ref={sectionRef} className="py-20 bg-background" id="interactive">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="interactive-title text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Interactive Playground</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {"Experience the power of GSAP animations. Click the buttons below to control the animation!"}
          </p>
        </div>

        <div className="interactive-content max-w-4xl mx-auto">
          <Card className="glass-effect border-border/50 p-8">
            <CardContent className="space-y-8">
              {/* Animation Stage */}
              <div
                className="relative h-64 bg-muted/20 rounded-lg overflow-hidden cursor-pointer"
                onClick={createRipple}
              >
                <div ref={ballsRef} className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-4 shadow-lg"></div>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full mx-4 shadow-lg"></div>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mx-4 shadow-lg"></div>
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full mx-4 shadow-lg"></div>
                </div>

                {/* Click hint */}
                <div className="absolute bottom-4 left-4 text-sm text-muted-foreground flex items-center">
                  <Zap className="w-4 h-4 mr-2" />
                  Click anywhere for ripple effect
                </div>
              </div>

              {/* Controls */}
              <div className="flex justify-center space-x-4">
                <Button
                  onClick={toggleAnimation}
                  className="play-button bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-5 h-5 mr-2" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      Play
                    </>
                  )}
                </Button>

                <Button
                  onClick={resetAnimation}
                  variant="outline"
                  className="reset-button border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-3 bg-transparent"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Reset
                </Button>
              </div>

              {/* Info */}
              <div className="text-center text-muted-foreground">
                <p className="text-sm">
                  {"This animation demonstrates GSAP's timeline capabilities with smooth easing and complex sequences."}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
