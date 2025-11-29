"use client"

import { useEffect, useState } from "react"
import { Users, Heart, Award } from "lucide-react"

type CounterProps = {
  target: number
  duration?: number
}

function Counter({ target, duration = 1500 }: CounterProps) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start: number | null = null
    const step = (timestamp: number) => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const current = Math.floor(progress * target)
      setValue(current)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration])

  return <span>{value}</span>
}

export default function StatisticsStrip() {
  const stats = [
    {
      icon: Users,
      value: 5000,
      suffix: "+",
      label: "Happy Patients",
      labelAr: "المرضى السعداء",
    },
    {
      icon: Heart,
      value: 50,
      suffix: "+",
      label: "Expert Doctors",
      labelAr: "الأطباء المتخصصين",
    },
    {
      icon: Award,
      value: 20,
      suffix: "+",
      label: "Years Experience",
      labelAr: "سنة خبرة",
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div
                key={idx}
                className="glass-effect p-8 rounded-xl text-center glow-teal transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-accent mb-4 mx-auto">
                  <Icon className="text-primary-foreground" size={28} />
                </div>
                <p className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-2">
                  <Counter target={stat.value} />
                  {stat.suffix}
                </p>
                <p className="font-semibold text-foreground mb-1">
                  {stat.label}
                </p>
                <p className="text-sm text-foreground/60">{stat.labelAr}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
