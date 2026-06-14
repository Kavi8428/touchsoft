"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export function TestimonialsSection({ data }: { data?: any[] }) {
  const testimonials = [
    {
      quote: "Touch Soft completely transformed our digital infrastructure. The team was incredibly professional, delivered ahead of schedule, and the product exceeded all our expectations.",
      name: "Arjun Seneviratne",
      role: "CEO, FinCorp Lanka",
      initials: "AS",
      bgColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    },
    {
      quote: "We partnered with Touch Soft for our e-commerce relaunch and the results were phenomenal. Sales increased by 140% in the first quarter after launch.",
      name: "Priya Navaratnam",
      role: "Director, MegaMart",
      initials: "PN",
      bgColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    },
    {
      quote: "The mobile app Touch Soft built for us is simply outstanding. Intuitive, fast, and our users absolutely love it. Best technology investment we've made.",
      name: "Dr. Dilshan Wijeratne",
      role: "Founder, HealthConnect",
      initials: "DW",
      bgColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    },
  ];

  const testimonialsToRender = data && data.length > 0 ? data : testimonials;

  return (
    <section id="testimonials" className="py-24 bg-secondary/30 relative">
      {/* Background decoration */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100/50 dark:bg-blue-900/30 text-primary text-xs font-bold tracking-widest uppercase mb-4"
          >
            CLIENT REVIEWS
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Don&apos;t just take our word for it — here&apos;s what our partners say about working with Touch Soft.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsToRender.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-card border border-border shadow-sm hover:shadow-md transition-shadow rounded-3xl p-8 flex flex-col h-full relative"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-6 absolute top-8 right-8" />
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>

              <p className="text-lg italic text-muted-foreground leading-relaxed mb-8 flex-grow">
                &quot;{t.quote}&quot;
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${t.bgColor}`}>
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
