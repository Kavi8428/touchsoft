"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy, Sparkles, Users } from "lucide-react";
import Link from "next/link";

export function HeroSection({ data }: { data: any }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative z-0 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[80vh] flex items-center">
      {/* Background Video */}
      <video
        src="/video/hero-section-v3.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="object-cover object-center absolute inset-0 -z-20 w-full h-full"
      />
      
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/80 to-transparent dark:from-background dark:via-background/90 dark:to-transparent" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                {data?.badgeText || "No.1 Software Solutions Partner"}
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6"
            >
              {data?.heading ? (
                // A simple approach: split by the first 2 words if you want to keep the styling, 
                // but let's just render the string directly or split if it contains "Digital Products"
                data.heading.includes("Digital Products") ? (
                  <>
                    We Build <span className="text-primary">Digital Products</span> That Drive Results
                  </>
                ) : (
                  data.heading
                )
              ) : (
                <>We Build <span className="text-primary">Digital Products</span> That Drive Results</>
              )}
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl"
            >
              {data?.description || "Touch Soft delivers cutting-edge software development, design, and digital transformation services tailored to your business goals."}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="rounded-full text-base px-8 py-6 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
                <Link href="#portfolio">{data?.button1Text || "View Our Work"}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base px-8 py-6 border-2 hover:bg-secondary transition-all hover:-translate-y-1 bg-background/50 backdrop-blur-sm">
                <Link href="#contact">{data?.button2Text || "Start a Project"}</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
