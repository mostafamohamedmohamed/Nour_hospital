"use client"

import { Heart, Brain, Stethoscope, Zap, Users, Activity } from "lucide-react"

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      icon: Heart,
      title: "Cardiology",
      titleAr: "أمراض القلب",
      description: "Advanced heart care & treatment",
      descAr: "رعاية القلب والعلاجات المتقدمة",
      bg: "/images/services/1.jpg",
      hoverBg: "/images/services/2.jpg",
    },
    {
      id: 2,
      icon: Brain,
      title: "Neurology",
      titleAr: "الأعصاب",
      description: "Neurological disorders treatment",
      descAr: "معالجة اضطرابات الجهاز العصبي",
      bg: "/images/services/3.jpg",
      hoverBg: "/images/services/4.jpg",
    },
    {
      id: 3,
      icon: Stethoscope,
      title: "General Medicine",
      titleAr: "الطب العام",
      description: "Comprehensive health services",
      descAr: "خدمات صحية شاملة",
      bg: "/images/services/5.jpg",
      hoverBg: "/images/services/6.jpg",
    },
    {
      id: 4,
      icon: Zap,
      title: "Emergency Care",
      titleAr: "الطوارئ",
      description: "24/7 emergency response",
      descAr: "خدمة طوارئ على مدار الساعة",
      bg: "/images/services/7.jpg",
      hoverBg: "/images/services/8.jpg",
    },
    {
      id: 5,
      icon: Users,
      title: "Surgery",
      titleAr: "الجراحة",
      description: "Advanced surgical procedures",
      descAr: "إجراءات جراحية متقدمة",
      bg: "/images/services/9.jpg",
      hoverBg: "/images/services/10.jpg",
    },
    {
      id: 6,
      icon: Activity,
      title: "Rehabilitation",
      titleAr: "إعادة التأهيل",
      description: "Complete recovery programs",
      descAr: "برامج التعافي الشاملة",
      bg: "/images/services/11.jpg",
      hoverBg: "/images/services/12.jpg",
    },
  ]

  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Element */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/15 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
            <span className="text-sm text-primary font-semibold">
              Our Services
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              خدماتنا الطبية
            </span>
            <br />
            <span className="text-foreground">Medical Services</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            جودة عالية وخدمات متكاملة - Premium quality and integrated
            services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.id}
                className="group [perspective:1000px] cursor-pointer"
              >
                {/* حاوية الكارت بارتفاع ثابت */}
                <div className="relative h-64 w-full rounded-xl transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* الوجه الأمامي */}
                  <div className="absolute inset-0 rounded-xl overflow-hidden [backface-visibility:hidden]">
                    {/* خلفية بصورة بنسبة شفافية 75% */}
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-75"
                      style={{ backgroundImage: `url('${service.bg}')` }}
                    />
                    {/* طبقة تغميق خفيفة */}
                    <div className="absolute inset-0 bg-background/70" />

                    {/* المحتوى الأمامي */}
                    <div className="relative z-10 h-full flex flex-col p-6">
                      <div className="mb-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:glow-teal transition-all">
                          <Icon className="text-primary-foreground" size={24} />
                        </div>
                      </div>
                      <div className="space-y-1 mb-3">
                        <h3 className="text-lg font-bold text-foreground">
                          {service.title}
                        </h3>
                        <h3 className="text-sm font-semibold text-primary">
                          {service.titleAr}
                        </h3>
                      </div>
                      <p className="text-xs text-foreground/70 mb-1">
                        {service.description}
                      </p>
                      <p className="text-xs text-primary/70">
                        {service.descAr}
                      </p>
                    </div>
                  </div>

                  {/* الوجه الخلفي */}
                  <div className="absolute inset-0 rounded-xl overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    {/* خلفية بصورة ثانية بشفافية كاملة */}
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${service.hoverBg}')` }}
                    />
                    {/* لو الصورة قوية جداً نخلي تغميق بسيط جداً */}
                    <div className="absolute inset-0 bg-black/10" />

                    {/* محتوى خلفي بسيط */}
                    <div className="relative z-10 h-full flex flex-col justify-end p-6 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
                      <div className="space-y-1 mb-2">
                        <h3 className="text-lg font-bold text-white">
                          {service.title}
                        </h3>
                        <h3 className="text-sm font-semibold text-accent">
                          {service.titleAr}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-200">
                        {service.description} - {service.descAr}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
