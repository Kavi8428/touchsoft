import { getSession, logout } from "@/lib/auth";
import Link from "next/link";
import { LayoutDashboard, Image as ImageIcon, FileText, Briefcase, Users, Phone, MessageSquare, LogOut } from "lucide-react";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { logoutAction } from "@/app/action/auth";

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  // We determine if we are on the login page via a header trick or just rely on session.
  // If there's no session, we just render children (which will be the login page due to middleware).
  if (!session) {
    return <>{children}</>;
  }

  const navItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Hero Section", href: "/admin/hero", icon: ImageIcon },
    { name: "About Section", href: "/admin/about", icon: FileText },
    { name: "Services", href: "/admin/services", icon: Briefcase },
    { name: "Projects", href: "/admin/projects", icon: Briefcase },
    { name: "Testimonials", href: "/admin/testimonials", icon: Users },
    { name: "Contact Info", href: "/admin/contact-info", icon: Phone },
    { name: "Messages", href: "/admin/messages", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800">
          <Link href="/admin" className="text-lg font-bold text-primary">
            Touch Soft Admin
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <form action={logoutAction}>
            <button type="submit" className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 flex items-center px-6 justify-between md:hidden">
          <Link href="/admin" className="text-lg font-bold text-primary">
            Admin
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="text-sm font-medium text-red-600">Logout</button>
          </form>
        </header>
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

