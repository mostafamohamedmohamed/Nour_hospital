"use client"

import type React from "react"
import { useState } from "react"
import { Calendar, Clock, User, Phone, Mail } from "lucide-react"

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    department: "",
  })

  const departments = [
    "Cardiology",
    "Neurology",
    "General Medicine",
    "Surgery",
    "Dentistry",
    "Orthopedics",
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <section
      id="appointment"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      // مسار الصورة: ضع الملف في public/images/clinic-bg.jpg
      style={{ backgroundImage: "url('/images/clinic-bg.jpg')" }}
    >
      {/* طبقة تغميق خفيفة فوق الخلفية */}
      <div className="absolute inset-0 bg-black/40 -z-10" />

      {/* إضاءة نيون إضافية */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/25 rounded-full blur-3xl opacity-70" />
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <span className="text-sm text-accent font-semibold">Book Now</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent to-primary">
              احجز موعدك
            </span>
            <br />
            <span className="text-foreground">Schedule Appointment</span>
          </h2>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-effect p-8 rounded-2xl space-y-6 glow-cyan"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Full Name / الاسم كاملاً
            </label>
            <div className="relative">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50"
                size={20}
              />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-primary/10 border border-primary/30 text-foreground placeholder-foreground/40 focus:border-primary focus:outline-none transition-colors"
                placeholder="Name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Email
            </label>
            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50"
                size={20}
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-primary/10 border border-primary/30 text-foreground placeholder-foreground/40 focus:border-primary focus:outline-none transition-colors"
                placeholder="Email"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Phone / الهاتف
            </label>
            <div className="relative">
              <Phone
                className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50"
                size={20}
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-primary/10 border border-primary/30 text-foreground placeholder-foreground/40 focus:border-primary focus:outline-none transition-colors"
                placeholder="Phone"
              />
            </div>
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Department / القسم
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-primary/10 border border-primary/30 text-foreground focus:border-primary focus:outline-none transition-colors"
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Date & Time */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Date / التاريخ
              </label>
              <div className="relative">
                <Calendar
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50"
                  size={20}
                />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-primary/10 border border-primary/30 text-foreground focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Time / الوقت
              </label>
              <div className="relative">
                <Clock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50"
                  size={20}
                />
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-primary/10 border border-primary/30 text-foreground focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full px-6 py-4 rounded-lg font-semibold text-base bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 glow-teal transform hover:scale-105"
          >
            احجز الآن / Book Appointment Now
          </button>

          <p className="text-xs text-foreground/50 text-center">
            Confirm to schedule your appointment with our expert physicians
          </p>
        </form>
      </div>
    </section>
  )
}
