"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsOpen(false)
  }

  const menuItems = [
    { label: "Services", id: "services", labelAr: "الخدمات" },
    { label: "Doctors", id: "doctors", labelAr: "الأطباء" },
    { label: "Departments", id: "departments", labelAr: "الأقسام" },
    { label: "Testimonials", id: "testimonials", labelAr: "آراء المرضى" },
    { label: "Contact", id: "contact", labelAr: "تواصل معنا" },
  ]

  return (
    <nav className="fixed top-0 z-50 w-full backdrop-blur-xl bg-background/80 border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent glow-teal flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">EMC</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  Elite Medical
                </p>
                <p className="text-xs text-muted-foreground">Advanced Healthcare</p>
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 rounded-lg font-medium text-sm bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 glow-teal">
              احجز موعد
            </button>
            <button className="px-6 py-2 rounded-lg font-medium text-sm border border-accent/50 text-accent hover:bg-accent/10 transition-all duration-300">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted/20 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-primary/10">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:bg-muted/20 hover:text-primary transition-colors"
              >
                {item.label} / {item.labelAr}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
