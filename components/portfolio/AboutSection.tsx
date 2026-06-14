"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, Handshake, CheckCircle, Briefcase } from "lucide-react";
import Image from "next/image";

export function AboutSection({ data }: { data: any }) {
  const features = [
    {
      icon: <Target className="w-6 h-6 text-pink-500" />,
      title: "Mission Driven",
      desc: "Focused on outcomes that matter to your business",
      bgColor: "bg-pink-100 dark:bg-pink-900/30",
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-yellow-500" />,
      title: "Innovation First",
      desc: "Always exploring the best modern solutions",
      bgColor: "bg-yellow-100 dark:bg-yellow-900/30",
    },
    {
      icon: <Handshake className="w-6 h-6 text-orange-500" />,
      title: "Client Partnership",
      desc: "Long-term relationships built on trust",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-green-500" />,
      title: "Quality Assured",
      desc: "Rigorous testing and delivery standards",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Image/Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="aspect-[4/3] rounded-3xl border border-border/50 relative overflow-hidden shadow-xl">
              <Image 
                src={data?.imagePath || "/image/about-us.png"} 
                alt="About Touch Soft" 
                fill 
                className="object-cover object-center" 
              />
            </div>

            {/* Floating Stats Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-8 -right-4 md:-right-8 bg-card border border-border shadow-xl rounded-2xl p-6 text-center z-20 min-w-[180px]"
            >
              <div className="text-5xl font-bold text-primary mb-2">{data?.yearsExperience || "3+"}</div>
              <div className="text-sm font-medium text-muted-foreground">Years of Excellence</div>
            </motion.div>
          </motion.div>

          {/* Right Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-start"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              {data?.badgeText || "ABOUT US"}
            </div>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              {data?.heading || "We Are Touch Soft"}
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {data?.description1 || "Touch Soft is a premier software development and digital solutions company. We partner with businesses of all sizes to deliver innovative technology that creates real impact — from startups to enterprise corporations."}
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              {data?.description2 || "Our team of experienced developers, designers, and strategists works collaboratively to turn your vision into powerful digital solutions."}
            </p>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {features.map((feature, idx) => (
                <motion.div 
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.3, duration: 0.5 }}
                  className="flex gap-4"
                >
                  <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${feature.bgColor}`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
