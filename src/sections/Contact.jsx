import { Mail, Phone, X, Link } from 'lucide-react'
import { socials } from '../data/socials'

const ICONS = { Mail, Phone, X, Link }

const testimonial = {
  name: 'Sarah Johnson',
  role: 'CTO, TechStartup',
  content:
    '"Alex is an exceptional developer who delivers high-quality work on time. His attention to detail and problem-solving skills are outstanding."',
  image: null,
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-heading font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                Let's Work Together in Mind?
              </h2>
              <p className="text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Have a project in mind? Let's create something amazing together!
              </p>
            </div>

            <div className="space-y-4">
              {socials.map((social) => {
                const Icon = ICONS[social.icon]
                return (
                  <div key={social.name} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                      {Icon && <Icon className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                        {social.name}
                      </p>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#64748B] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors"
                      >
                        {social.label}
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E2E8F0] dark:bg-[#1E293B] dark:border-[#334155] rounded-xl p-8 transition-colors">
            <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#F1F5F9] mb-6">Send Message</h3>
            <form
              action="https://formspree.io/f/your-form-id"
              method="POST"
              className="space-y-4"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F1F5F9] dark:placeholder:text-[#94A3B8] dark:focus:ring-[#38BDF8]/40 dark:focus:border-[#38BDF8] outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F1F5F9] dark:placeholder:text-[#94A3B8] dark:focus:ring-[#38BDF8]/40 dark:focus:border-[#38BDF8] outline-none transition-all"
                    placeholder="you@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F172A] dark:text-[#F1F5F9] mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F1F5F9] dark:placeholder:text-[#94A3B8] dark:focus:ring-[#38BDF8]/40 dark:focus:border-[#38BDF8] outline-none transition-all"
                  placeholder="Write your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#2563EB] text-white rounded-xl font-medium hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#7DD3FC] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
            <p className="mt-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Form uses Formspree. Replace 'your-form-id' with your own Formspree ID.
            </p>
          </div>
        </div>

        {/* Testimonial Section */}
        <div className="mt-12 bg-[#FFFFFF] border border-[#E2E8F0] dark:bg-[#1E293B] dark:border-[#334155] rounded-2xl p-8 transition-colors">
          <div className="flex items-center gap-4 mb-6">
            {testimonial.image ? (
              <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#2563EB] dark:bg-[#38BDF8] flex items-center justify-center text-white dark:text-[#0F172A] font-bold text-sm">
                {testimonial.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">{testimonial.name}</p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{testimonial.role}</p>
            </div>
          </div>
          <p className="text-[#64748B] dark:text-[#94A3B8] italic leading-relaxed">
            "{testimonial.content}"
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact