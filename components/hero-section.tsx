"use client"
import Image from "next/image"
import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

function Counter({ target, duration = 1500 }: { target: number; duration?: number }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start: number | null = null
    const animate = (timestamp: number) => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const current = Math.floor(progress * target)
      setValue(current)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [target, duration])

  return <span>{value}</span>
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen px-4 sm:px-6 lg:px-8 overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero/hero-bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 max-w-7xl mx-auto pt-32 pb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                <span className="text-sm text-primary font-semibold">
                  الرعاية الطبية المتقدمة
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
                  الرعاية الصحية
                </span>
                <br />
                <span className="text-foreground">من المستقبل</span>
              </h1>
              <p className="text-lg text-foreground/70">
                Advanced Medical Care Today
              </p>
            </div>

            <p className="text-base text-foreground/60 leading-relaxed max-w-lg">
              جودة عالية - تكنولوجيا متقدمة - فريق متخصص / Premium services
              with cutting-edge technology and expert physicians
            </p>

            {/* Stats Preview مع عدّاد */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="glass-effect p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-primary">
                  <Counter target={500} />+
                </p>
                <p className="text-xs text-foreground/60">المرضى / Patients</p>
              </div>
              <div className="glass-effect p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-accent">
                  <Counter target={50} />+
                </p>
                <p className="text-xs text-foreground/60">الأطباء / Doctors</p>
              </div>
              <div className="glass-effect p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-secondary">
                  <Counter target={20} />+
                </p>
                <p className="text-xs text-foreground/60">السنوات / Years</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-xl font-semibold text-base bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 glow-teal transform hover:scale-105">
                احجز موعد / Book Appointment
              </button>
              <button className="px-8 py-4 rounded-xl font-semibold text-base border-2 border-accent/50 text-accent hover:bg-accent/10 transition-all duration-300">
                تعرف أكثر / Learn More
              </button>
            </div>
          </div>

          {/* Right Side كما هو مع الصور */}
          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="absolute inset-0 glow-cyan rounded-2xl opacity-50" />
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute inset-0 rounded-2xl border border-primary/30 overflow-hidden">
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-px border-l border-t border-primary/20">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="border-r border-b border-primary/10 hover:bg-primary/5 transition-colors"
                    />
                  ))}
                </div>
              </div>

              <div className="relative z-10 space-y-6 w-full px-8">
                <div className="glass-effect p-6 rounded-xl space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary glow-teal" />
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/40 bg-background/80">
                      <Image
                        src="/images/icons/patient.png"
                        alt="Patient icon"
                        width={32}
                        height={32}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-semibold text-primary">
                      Patient ID: 78452
                    </p>
                  </div>
                  <div className="space-y-2 text-xs text-foreground/60">
                    <p>Diagnosis: Advanced Care Protocol</p>
                    <p>Status: Monitoring System Active</p>
                  </div>
                </div>

                <div className="glass-effect p-6 rounded-xl space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent glow-cyan" />
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-accent/40 bg-background/80">
                      <Image
                        src="/images/icons/vitals.png"
                        alt="Vitals icon"
                        width={32}
                        height={32}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-semibold text-accent">
                      Vitals Monitoring
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs text-foreground/60">
                    <p>Heart Rate: 72 BPM</p>
                    <p>Oxygen: 98%</p>
                    <p>BP: 120/80</p>
                    <p>Temp: 98.6°F</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="h-1 flex-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-50" />
                  <div className="h-1 flex-1 bg-primary/20 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-primary/40" size={24} />
      </div>
    </section>
  )
}
