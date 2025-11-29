"use client"

import Image from "next/image"

export default function DepartmentsSection() {
  const departments = [
    {
      name: "Cardiology",
      nameAr: "أمراض القلب",
      color: "from-primary",
      image: "/images/departments/cardiology.jpg",
    },
    {
      name: "Neurology",
      nameAr: "الأعصاب",
      color: "from-accent",
      image: "/images/departments/neurology.jpg",
    },
    {
      name: "Orthopedics",
      nameAr: "العظام",
      color: "from-secondary",
      image: "/images/departments/orthopedics.jpg",
    },
    {
      name: "Pediatrics",
      nameAr: "الأطفال",
      color: "from-primary",
      image: "/images/departments/pediatrics.jpg",
    },
    {
      name: "Oncology",
      nameAr: "الأورام",
      color: "from-accent",
      image: "/images/departments/oncology.jpg",
    },
    {
      name: "Dentistry",
      nameAr: "طب الأسنان",
      color: "from-secondary",
      image: "/images/departments/dentistry.jpg",
    },
    {
      name: "Dermatology",
      nameAr: "الجلدية",
      color: "from-primary",
      image: "/images/departments/dermatology.jpg",
    },
    {
      name: "ENT",
      nameAr: "الأنف والأذن",
      color: "from-accent",
      image: "/images/departments/ent.jpg",
    },
  ]

  return (
    <section
      id="departments"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Element */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30">
            <span className="text-sm text-secondary font-semibold">Departments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary">
              أقسامنا
            </span>
            <br />
            <span className="text-foreground">Medical Departments</span>
          </h2>
        </div>

        {/* Departments Grid – هنا مرة واحدة فقط */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {departments.map((dept, idx) => (
            <div
              key={idx}
              className="glass-effect px-6 py-4 rounded-lg hover:border-secondary/50 transition-all duration-300 group cursor-pointer text-center flex flex-col items-center"
            >
              {/* صورة القسم */}
              <div className="w-14 h-14 mb-3 rounded-full overflow-hidden border border-secondary/40">
                <Image
                  src={dept.image}
                  alt={dept.name}
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* الاسم بالإنجليزي مع التدرّج */}
              <div
                className={`text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r ${dept.color} to-accent mb-1`}
              >
                {dept.name}
              </div>

              {/* الاسم بالعربي */}
              <p className="text-xs text-foreground/60">{dept.nameAr}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
