"use client"

import { useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Mr. Ahmed Mohammed",
      nameAr: "السيد احمد محمد",
      text: "Exceptional care and professional staff. The latest technology combined with expert physicians made my recovery smooth and fast.",
      textAr:
        "رعاية استثنائية وفريق محترف. التكنولوجيا الحديثة مع الأطباء الخبراء جعلت تعافي سريع وسهل.",
      rating: 5,
      image: "/images/testimonials/3.jpg",
    },
    {
      id: 2,
      name: "Mrs. Fatima Al-Mansouri",
      nameAr: "السيدة فاطمة المنصوري",
      text: "Outstanding experience! The doctors explained everything clearly and the facility is world-class. Highly recommended.",
      textAr:
        "تجربة رائعة جداً! شرح الأطباء كل شيء بوضوح والمركز بمستوى عالمي. موصى به بشدة.",
      rating: 5,
      image: "/images/testimonials/2.jpg",
    },
    {
      id: 3,
      name: "Mr. Khalid Al-Dossary",
      nameAr: "السيد خالد الدوسري",
      text: "Great medical team with modern equipment. I felt safe and well-cared for throughout my treatment.",
      textAr:
        "فريق طبي رائع مع معدات حديثة. شعرت بالأمان والرعاية الجيدة طوال فترة العلاج.",
      rating: 4.8,
      image: "/images/testimonials/1.jpg",
    },
  ]

  const [current, setCurrent] = useState(0)

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const t = testimonials[current]

  return (
    <section
      id="testimonials"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Element */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
            <span className="text-sm text-primary font-semibold">
              Patient Reviews
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              آراء المرضى
            </span>
            <br />
            <span className="text-foreground">Testimonials</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative flex items-center gap-4">
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            className="hidden sm:flex w-10 h-10 rounded-full bg-background/80 border border-primary/40 items-center justify-center text-primary hover:bg-primary/20 transition"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Card */}
          <div className="flex-1">
            <div className="rounded-2xl p-8 sm:p-10 transition-all duration-300 border glass-effect bg-background/80 hover:bg-gradient-to-br hover:from-primary/20 hover:to-accent/20 hover:border-accent/60">
              {/* Quote Icon */}
              <Quote className="text-primary/40 mb-4" size={32} />

              {/* Avatar + Name */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/40">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-primary/70">{t.nameAr}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.round(t.rating)
                        ? "fill-primary text-primary"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-foreground/70 mb-2 italic">
                "{t.text}"
              </p>
              <p className="text-xs text-foreground/60 mb-4">
                "{t.textAr}"
              </p>

              {/* Dots + Counter */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrent(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === current
                          ? "bg-primary w-4"
                          : "bg-primary/30 hover:bg-primary/60 w-2"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-foreground/50">
                  {current + 1} / {testimonials.length}
                </span>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="hidden sm:flex w-10 h-10 rounded-full bg-background/80 border border-primary/40 items-center justify-center text-primary hover:bg-primary/20 transition"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
