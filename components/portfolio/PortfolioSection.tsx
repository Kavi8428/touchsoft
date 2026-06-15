"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import Image from "next/image";

export function PortfolioSection({ data }: { data?: any[] }) {
  const projects = [
    {
      title: "FinTrack Pro Platform",
      description: "A comprehensive financial management dashboard for a leading banking institution — real-time analytics, reporting, and automation.",
      iconName: "Landmark",
      tags: ["React", "Node.js", "AWS"],
      imageBg: "bg-blue-200 dark:bg-blue-900/40",
    },
    {
      title: "MegaMart E-Commerce",
      description: "A high-scale e-commerce platform handling 50,000+ daily transactions with lightning-fast performance and smart recommendations.",
      iconName: "ShoppingCart",
      tags: ["Next.js", "GraphQL", "Redis"],
      imageBg: "bg-green-200 dark:bg-green-900/40",
    },
    {
      title: "HealthConnect App",
      description: "A telemedicine mobile app connecting patients with doctors across Sri Lanka — secure, HIPAA-compliant, and feature-rich.",
      iconName: "Activity",
      tags: ["Flutter", "Firebase", "AI"],
      imageBg: "bg-pink-200 dark:bg-pink-900/40",
    },
    {
      title: "EduLearn LMS",
      description: "A full-featured learning management system serving 30,000 students with live classes, assessments, and progress tracking.",
      iconName: "BookOpen",
      tags: ["Vue.js", "Django", "PostgreSQL"],
      imageBg: "bg-purple-200 dark:bg-purple-900/40",
    },
    {
      title: "BuildCo ERP System",
      description: "A custom enterprise resource planning system for a construction giant — project management, procurement, and HR in one platform.",
      iconName: "Building",
      tags: ["Angular", "Java", "Azure"],
      imageBg: "bg-orange-200 dark:bg-orange-900/40",
    },
    {
      title: "LogiTrack Delivery",
      description: "Real-time logistics and delivery tracking platform with AI-powered route optimisation for a national courier service.",
      iconName: "Truck",
      tags: ["React Native", "Python", "GCP"],
      imageBg: "bg-cyan-200 dark:bg-cyan-900/40",
    },
  ];

  const projectsToRender = data && data.length > 0 ? data : projects;

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100/50 dark:bg-blue-900/30 text-primary text-xs font-bold tracking-widest uppercase mb-4"
          >
            OUR WORK
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Featured Projects
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            A selection of projects we&apos;re proud of — each one a story of challenge, collaboration, and excellent delivery.
          </motion.p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsToRender.map((project, idx) => {
            const IconComponent = (LucideIcons as any)[project.iconName] || LucideIcons.HelpCircle;
            
            // Dynamically get matching text color class based on the imageBg class
            let iconColorClass = "text-foreground/50";
            if (project.imageBg) {
              const bgClass = project.imageBg.trim().split(/\s+/)[0];
              const parts = bgClass.split('-');
              if (parts.length >= 2) {
                const color = parts[1];
                if (color && !['primary', 'secondary', 'accent', 'muted', 'card'].includes(color)) {
                  iconColorClass = `text-${color}-500/50 dark:text-${color}-400/50`;
                }
              }
            }

            const MotionComponent = project.isLinkEnabled && project.projectUrl ? motion.a : motion.div;

            return (
            <MotionComponent
              key={project.title}
              href={project.isLinkEnabled && project.projectUrl ? (project.projectUrl.startsWith('http') ? project.projectUrl : `https://${project.projectUrl}`) : undefined}
              target={project.isLinkEnabled && project.projectUrl ? "_blank" : undefined}
              rel={project.isLinkEnabled && project.projectUrl ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group bg-card border border-border hover:shadow-xl transition-all rounded-3xl overflow-hidden flex flex-col h-full cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className={`w-full aspect-[4/3] flex items-center justify-center relative overflow-hidden ${project.imageBg}`}>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 z-10" />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  {project.imagePath ? (
                    <Image src={project.imagePath} alt={project.title} fill className="object-cover" />
                  ) : project.icon ? (
                    project.icon
                  ) : (
                    <IconComponent className={`w-16 h-16 ${iconColorClass}`} />
                  )}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {project.description || project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag: string) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </MotionComponent>
          )})}
        </div>
      </div>
    </section>
  );
}
