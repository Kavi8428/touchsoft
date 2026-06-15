import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, MessageSquare, LayoutDashboard } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [
    servicesCount,
    projectsCount,
    testimonialsCount,
    messagesCount
  ] = await Promise.all([
    prisma.service.count(),
    prisma.project.count(),
    prisma.testimonial.count(),
    prisma.contactMessage.count({ where: { isRead: false } }),
  ]);

  const stats = [
    { name: "Total Services", value: servicesCount, icon: Briefcase, color: "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30" },
    { name: "Total Projects", value: projectsCount, icon: LayoutDashboard, color: "text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30" },
    { name: "Testimonials", value: testimonialsCount, icon: Users, color: "text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/30" },
    { name: "Unread Messages", value: messagesCount, icon: MessageSquare, color: "text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/30" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-border shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.name}
              </CardTitle>
              <div className={`p-2 rounded-full ${stat.color}`}>
                <stat.icon className="w-4 h-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

