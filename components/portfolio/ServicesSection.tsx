"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

export function ServicesSection({ data }: { data?: any[] }) {
  const services = [
    {
      title: "Web Development",
      description: "Custom, scalable web applications built with modern frameworks. Responsive, fast, and SEO-optimised from the ground up.",
      iconName: "MonitorSmartphone",
      tags: ["React", "Node.js", "Next.js"],
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps for iOS and Android that deliver seamless user experiences on every device.",
      iconName: "Smartphone",
      tags: ["Flutter", "Swift", "Kotlin"],
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
    },
    {
      title: "Cloud & DevOps",
      description: "Scalable cloud infrastructure, CI/CD pipelines, and DevOps practices that keep your systems reliable and high-performing.",
      iconName: "Cloud",
      tags: ["AWS", "Azure", "GCP"],
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      title: "UI / UX Design",
      description: "Human-centred design that balances aesthetics with functionality. We craft interfaces users love to use.",
      iconName: "Palette",
      tags: ["Figma", "Prototyping"],
      bgColor: "bg-pink-50 dark:bg-pink-900/20",
    },
    {
      title: "AI & Automation",
      description: "Intelligent automation and AI-powered features that streamline workflows and unlock new business capabilities.",
      iconName: "Bot",
      tags: ["ML", "LLMs", "APIs"],
      bgColor: "bg-teal-50 dark:bg-teal-900/20",
    },
    {
      title: "Cybersecurity",
      description: "End-to-end security audits, penetration testing, and implementation of enterprise-grade security protocols.",
      iconName: "ShieldCheck",
      tags: ["Audits", "Compliance"],
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
    },
  ];

  const servicesToRender = data && data.length > 0 ? data : services;

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100/50 dark:bg-blue-900/30 text-primary text-xs font-bold tracking-widest uppercase mb-4"
          >
            WHAT WE DO
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Our Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            From concept to deployment — we cover every stage of your digital journey with precision and excellence.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesToRender.map((service, idx) => {
            const IconComponent = (LucideIcons as any)[service.iconName] || LucideIcons.HelpCircle;
            
            // Dynamically get matching text color class based on the bgColor class
            let iconColorClass = "text-foreground/80";
            if (service.bgColor) {
              const bgClass = service.bgColor.trim().split(/\s+/)[0];
              const parts = bgClass.split('-');
              if (parts.length >= 2) {
                const color = parts[1];
                if (color && !['primary', 'secondary', 'accent', 'muted', 'card'].includes(color)) {
                  iconColorClass = `text-${color}-500 dark:text-${color}-400`;
                }
              }
            }

            return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-card border border-border hover:shadow-lg transition-all rounded-3xl p-8 flex flex-col h-full"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${service.bgColor}`}>
                {service.icon ? service.icon : <IconComponent className={`w-8 h-8 ${iconColorClass}`} />}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                {service.description || service.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {service.tags.map((tag: string) => (
                  <span 
                    key={tag} 
                    className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}
