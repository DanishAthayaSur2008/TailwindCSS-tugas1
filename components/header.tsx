"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Menu, X } from "lucide-react"

export default function Header() {
  const headerRef = useRef<HTMLElement | null>(null)
  const [isDark, setIsDark] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!headerRef.current) return

    // Header slide down animation
    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.2 },
    )

    // Logo pulse animation
    gsap.to(".logo", {
      scale: 1.05,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    })
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")

    // Theme toggle animation
    gsap.to(".theme-icon", {
      rotation: 360,
      duration: 0.5,
      ease: "power2.inOut",
    })
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)

    // Menu animation
    if (!isMenuOpen) {
      gsap.fromTo(".mobile-menu", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" })
    }
  }

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="logo flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">N</span>
            </div>
            <span className="font-bold text-xl gradient-text">NyobaTailwindCSS</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { name: "Beranda", href: "home" },
              { name: "Fitur", href: "features" },
              { name: "Interaktif", href: "interactive" },
              { name: "Tentang", href: "about" },
            ].map((item) => (
              <a
                key={item.name}
                href={`#${item.href}`}
                className="nav-link text-foreground hover:text-primary transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="theme-icon">
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <Button className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
              Mulai Eksplorasi
            </Button>

            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" onClick={toggleMenu} className="md:hidden">
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu md:hidden mt-4 pb-4 border-t border-border/50">
            <nav className="flex flex-col space-y-4 mt-4">
              {[
                { name: "Beranda", href: "home" },
                { name: "Fitur", href: "features" },
                { name: "Interaktif", href: "interactive" },
                { name: "Tentang", href: "about" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={`#${item.href}`}
                  className="text-foreground hover:text-primary transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground">Mulai Eksplorasi</Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
