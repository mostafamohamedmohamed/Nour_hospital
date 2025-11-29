"use client"

import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Linkedin } from "lucide-react"

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-primary/10"
    >
      {/* Background Element */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-px opacity-10">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="border border-primary/20" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  تواصل معنا
                </span>
              </h2>
              <p className="text-foreground/70">Contact Us for more information</p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {/* Address */}
              <div className="glass-effect p-6 rounded-lg flex gap-4 items-start hover:border-primary/50 transition-all">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Our Location</p>
                  <p className="text-sm text-foreground/60">
King Abdullah Road, Al Mughrizat District, Riyadh 12482, Saudi Arabia
                  </p>
                  <p className="text-sm text-primary">نور</p>
                </div>
              </div>

              {/* Phone */}
              <div className="glass-effect p-6 rounded-lg flex gap-4 items-start hover:border-accent/50 transition-all">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <p className="text-sm text-foreground/60">+966 11 820 0000</p>
                  <p className="text-sm text-accent">24/7 Support Available</p>
                </div>
              </div>

              {/* Email */}
              <div className="glass-effect p-6 rounded-lg flex gap-4 items-start hover:border-primary/50 transition-all">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                  <Mail className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-sm text-foreground/60">info@elitemedical.com</p>
                  <p className="text-sm text-primary">support@elitemedical.com</p>
                </div>
              </div>

              {/* Hours */}
              <div className="glass-effect p-6 rounded-lg flex gap-4 items-start hover:border-accent/50 transition-all">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Working Hours</p>
                  <p className="text-sm text-foreground/60">
                    Saturday - Thursday: 8 AM - 8 PM
                  </p>
                  <p className="text-sm text-accent">Emergency: 24/7 Open</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm font-semibold text-foreground mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Linkedin].map((Icon, idx) => (
                  <button
                    key={idx}
                    className="w-10 h-10 rounded-lg bg-primary/20 hover:bg-primary/40 flex items-center justify-center transition-all duration-300 group"
                  >
                    <Icon
                      className="text-primary group-hover:text-accent transition-colors"
                      size={20}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Map Preview - Google Maps */}
          <div className="relative h-96 rounded-2xl overflow-hidden glass-effect glow-cyan">
            <iframe              src="https://www.google.com/maps/embed?https://maps.app.goo.gl/Lqy5qHDMFCHbLBaW8=ضع_الرابط_الكامل_من_Google_هنا"

              style={{ border: 0, width: "100%", height: "100%" }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
          <p>&copy; 2025 Elite Medical Center. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
