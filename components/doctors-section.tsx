"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

export default function DoctorsSection() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Ahmed Hassan",
      nameAr: "د. احمد حسن",
      specialty: "Cardiologist",
      specialtyAr: "طبيب قلب",
      experience: "15+ years",
      rating: 4.9,
      image: "/images/doctor/1.jpg",
    },
    {
      id: 2,
      name: "Dr. Fatima Al-Zahra",
      nameAr: "د. فاطمة الزهراء",
      specialty: "Neurologist",
      specialtyAr: "طبيبة أعصاب",
      experience: "12+ years",
      rating: 4.8,
      image: "/images/doctor/2.jpg",
    },
    {
      id: 3,
      name: "Dr. Mohammad Khan",
      nameAr: "د. محمد خان",
      specialty: "Surgeon",
      specialtyAr: "جراح",
      experience: "18+ years",
      rating: 4.9,
      image: "/images/doctor/3.jpg",
    },
    {
      id: 4,
      name: "Dr. Layla Ibrahim",
      nameAr: "د. ليلى إبراهيم",
      specialty: "General Physician",
      specialtyAr: "طبيبة عامة",
      experience: "10+ years",
      rating: 4.7,
      image: "/images/doctor/4.jpg",
    },
  ]

  const [current, setCurrent] = useState(0)

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? doctors.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrent((prev) => (prev === doctors.length - 1 ? 0 : prev + 1))
  }

  const doctor = doctors[current]

  return (
    <section
      id="doctors"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Element */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <span className="text-sm text-accent font-semibold">
              Expert Team
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-primary">
              فريقنا الطبي
            </span>
            <br />
            <span className="text-foreground">Our Doctors</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center gap-4">
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            className="hidden sm:flex w-10 h-10 rounded-full bg-background/80 border border-accent/40 items-center justify-center text-accent hover:bg-accent/20 transition"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Card */}
          <div className="flex-1">
            <div className="glass-effect p-6 sm:p-8 rounded-2xl border border-transparent hover:border-accent/60 transition-all duration-300 hover:shadow-xl hover:shadow-accent/20 group bg-background/80 hover:bg-gradient-to-br hover:from-accent/10 hover:to-primary/10">
              {/* Doctor Avatar */}
              <div className="mb-6 h-32 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:glow-cyan transition-all overflow-hidden relative">
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-px border border-primary/10">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="border border-primary/5" />
                  ))}
                </div>
                <div className="relative w-20 h-20 rounded-full overflow-hidden border border-primary/40 bg-background/80">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {doctor.name}
                  </h3>
                  <p className="text-sm text-primary font-semibold">
                    {doctor.nameAr}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-accent font-medium">
                    {doctor.specialty}
                  </p>
                  <p className="text-xs text-foreground/60">
                    {doctor.specialtyAr}
                  </p>
                </div>
                <p className="text-xs text-foreground/50">
                  {doctor.experience}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 pt-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(doctor.rating)
                            ? "fill-primary text-primary"
                            : "text-muted-foreground"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-xs text-foreground/60">
                    {doctor.rating}
                  </span>
                </div>

                <button className="w-full mt-4 px-4 py-2 rounded-lg text-sm font-medium bg-primary/20 text-primary hover:bg-primary/30 transition-colors">
                  View Profile
                </button>

                {/* Dots */}
                <div className="flex justify-center gap-2 pt-4">
                  {doctors.map((d, index) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setCurrent(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === current
                          ? "bg-accent w-4"
                          : "bg-accent/30 hover:bg-accent/60 w-2"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="hidden sm:flex w-10 h-10 rounded-full bg-background/80 border border-accent/40 items-center justify-center text-accent hover:bg-accent/20 transition"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
