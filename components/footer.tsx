"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Github, Twitter, Linkedin, Mail, Heart } from "lucide-react"

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!footerRef.current) return

    // Footer slide up animation
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      },
    )

    // Social icons hover animation
    const socialIcons = document.querySelectorAll(".social-icon")
    socialIcons.forEach((icon) => {
      icon.addEventListener("mouseenter", () => {
        gsap.to(icon, { scale: 1.2, rotation: 5, duration: 0.3, ease: "back.out(1.7)" })
      })

      icon.addEventListener("mouseleave", () => {
        gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3, ease: "power2.out" })
      })
    })

    // Heart beat animation
    gsap.to(".heart-beat", {
      scale: 1.2,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    })
  }, [])

  return (
    <footer ref={footerRef} className="bg-card border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="font-bold text-xl gradient-text">EksplorasiCSS</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {
                "Showcase eksplorasi TailwindCSS dengan animasi GSAP yang memukau untuk pembelajaran modern web development."
              }
            </p>
          </div>

          {/* Links */}
          <div className="text-center">
            <h3 className="font-semibold text-foreground mb-4">Navigasi Cepat</h3>
            <div className="space-y-2">
              {[
                { name: "Beranda", href: "home" },
                { name: "Fitur", href: "features" },
                { name: "Interaktif", href: "interactive" },
                { name: "Tentang", href: "about" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={`#${link.href}`}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="text-center md:text-right">
            <h3 className="font-semibold text-foreground mb-4">Koneksi</h3>
            <div className="flex justify-center md:justify-end space-x-4">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "#", label: "Email" },
              ].map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="social-icon p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/50 pt-8 text-center">
          <p className="text-muted-foreground flex items-center justify-center">
            {"Dibuat dengan "}
            <Heart className="heart-beat w-4 h-4 mx-1 text-red-500" />
            {" menggunakan TailwindCSS & GSAP"}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {"© 2024 EksplorasiCSS. Dibuat untuk tujuan pembelajaran dan eksplorasi."}
          </p>
        </div>
      </div>
    </footer>
  )
}
