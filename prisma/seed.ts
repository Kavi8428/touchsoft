import { prisma } from '../lib/prisma';

async function main() {
  console.log('Seeding database...');

  // Hero Content
  await prisma.heroContent.deleteMany();
  await prisma.heroContent.create({
    data: {
      badgeText: 'No.1 Software Solutions Partner',
      heading: 'We Build Digital Products That Drive Results',
      description: 'Touch Soft delivers cutting-edge software development, design, and digital transformation services tailored to your business goals.',
      button1Text: 'View Our Work',
      button2Text: 'Start a Project',
    },
  });

  // About Content
  await prisma.aboutContent.deleteMany();
  await prisma.aboutContent.create({
    data: {
      imagePath: '/image/about-us.png',
      yearsExperience: '3+',
      badgeText: 'ABOUT US',
      heading: 'We Are Touch Soft',
      description1: 'Touch Soft is a premier software development and digital solutions company. We partner with businesses of all sizes to deliver innovative technology that creates real impact — from startups to enterprise corporations.',
      description2: 'Our team of experienced developers, designers, and strategists works collaboratively to turn your vision into powerful digital solutions.',
    },
  });

  // Services
  await prisma.service.deleteMany();
  const services = [
    {
      title: "Web Development",
      description: "Custom, scalable web applications built with modern frameworks. Responsive, fast, and SEO-optimised from the ground up.",
      iconName: "MonitorSmartphone",
      tags: ["React", "Node.js", "Next.js"],
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      order: 1,
    },
    {
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps for iOS and Android that deliver seamless user experiences on every device.",
      iconName: "Smartphone",
      tags: ["Flutter", "Swift", "Kotlin"],
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
      order: 2,
    },
    {
      title: "Cloud & DevOps",
      description: "Scalable cloud infrastructure, CI/CD pipelines, and DevOps practices that keep your systems reliable and high-performing.",
      iconName: "Cloud",
      tags: ["AWS", "Azure", "GCP"],
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
      order: 3,
    },
    {
      title: "UI / UX Design",
      description: "Human-centred design that balances aesthetics with functionality. We craft interfaces users love to use.",
      iconName: "Palette",
      tags: ["Figma", "Prototyping"],
      bgColor: "bg-pink-50 dark:bg-pink-900/20",
      order: 4,
    },
    {
      title: "AI & Automation",
      description: "Intelligent automation and AI-powered features that streamline workflows and unlock new business capabilities.",
      iconName: "Bot",
      tags: ["ML", "LLMs", "APIs"],
      bgColor: "bg-teal-50 dark:bg-teal-900/20",
      order: 5,
    },
    {
      title: "Cybersecurity",
      description: "End-to-end security audits, penetration testing, and implementation of enterprise-grade security protocols.",
      iconName: "ShieldCheck",
      tags: ["Audits", "Compliance"],
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
      order: 6,
    },
  ];

  for (const s of services) {
    await prisma.service.create({ data: s });
  }

  // Projects
  await prisma.project.deleteMany();
  const projects = [
    {
      title: "FinTrack Pro Platform",
      description: "A comprehensive financial management dashboard for a leading banking institution — real-time analytics, reporting, and automation.",
      iconName: "Landmark",
      tags: ["React", "Node.js", "AWS"],
      imageBg: "bg-blue-200 dark:bg-blue-900/40",
      order: 1,
    },
    {
      title: "MegaMart E-Commerce",
      description: "A high-scale e-commerce platform handling 50,000+ daily transactions with lightning-fast performance and smart recommendations.",
      iconName: "ShoppingCart",
      tags: ["Next.js", "GraphQL", "Redis"],
      imageBg: "bg-green-200 dark:bg-green-900/40",
      order: 2,
    },
    {
      title: "HealthConnect App",
      description: "A telemedicine mobile app connecting patients with doctors across Sri Lanka — secure, HIPAA-compliant, and feature-rich.",
      iconName: "Activity",
      tags: ["Flutter", "Firebase", "AI"],
      imageBg: "bg-pink-200 dark:bg-pink-900/40",
      order: 3,
    },
    {
      title: "EduLearn LMS",
      description: "A full-featured learning management system serving 30,000 students with live classes, assessments, and progress tracking.",
      iconName: "BookOpen",
      tags: ["Vue.js", "Django", "PostgreSQL"],
      imageBg: "bg-purple-200 dark:bg-purple-900/40",
      order: 4,
    },
    {
      title: "BuildCo ERP System",
      description: "A custom enterprise resource planning system for a construction giant — project management, procurement, and HR in one platform.",
      iconName: "Building",
      tags: ["Angular", "Java", "Azure"],
      imageBg: "bg-orange-200 dark:bg-orange-900/40",
      order: 5,
    },
    {
      title: "LogiTrack Delivery",
      description: "Real-time logistics and delivery tracking platform with AI-powered route optimisation for a national courier service.",
      iconName: "Truck",
      tags: ["React Native", "Python", "GCP"],
      imageBg: "bg-cyan-200 dark:bg-cyan-900/40",
      order: 6,
    },
  ];

  for (const p of projects) {
    await prisma.project.create({ data: p });
  }

  // Testimonials
  await prisma.testimonial.deleteMany();
  const testimonials = [
    {
      quote: "Touch Soft completely transformed our digital infrastructure. The team was incredibly professional, delivered ahead of schedule, and the product exceeded all our expectations.",
      name: "Arjun Seneviratne",
      role: "CEO, FinCorp Lanka",
      initials: "AS",
      bgColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
      order: 1,
    },
    {
      quote: "We partnered with Touch Soft for our e-commerce relaunch and the results were phenomenal. Sales increased by 140% in the first quarter after launch.",
      name: "Priya Navaratnam",
      role: "Director, MegaMart",
      initials: "PN",
      bgColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
      order: 2,
    },
    {
      quote: "The mobile app Touch Soft built for us is simply outstanding. Intuitive, fast, and our users absolutely love it. Best technology investment we've made.",
      name: "Dr. Dilshan Wijeratne",
      role: "Founder, HealthConnect",
      initials: "DW",
      bgColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
      order: 3,
    },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }

  // Contact Info
  await prisma.contactInfo.deleteMany();
  await prisma.contactInfo.create({
    data: {
      phone1: '+94 11 234 5678',
      phone2: '+94 77 123 4567',
      email1: 'hello@touchsoft.lk',
      email2: 'support@touchsoft.lk',
      addressLine1: '123 Tech Avenue,',
      addressLine2: 'Colombo 03, Sri Lanka',
      workingHours1: 'Mon - Fri: 9:00 AM - 6:00 PM',
      workingHours2: 'Weekend: Closed',
    },
  });

  console.log('Database seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
