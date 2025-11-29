"use client"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import DoctorsSection from "@/components/doctors-section"
import DepartmentsSection from "@/components/departments-section"
import StatisticsStrip from "@/components/statistics-strip"
import TestimonialsSection from "@/components/testimonials-section"
import AppointmentForm from "@/components/appointment-form"
import ContactSection from "@/components/contact-section"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <DoctorsSection />
      <DepartmentsSection />
      <StatisticsStrip />
      <TestimonialsSection />
      <AppointmentForm />
      <ContactSection />
    </main>
  )
}
