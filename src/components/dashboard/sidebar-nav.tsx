
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AreaChart,
  KanbanSquare,
  Landmark,
  LayoutDashboard,
  Plus,
  ReceiptText,
  Settings,
  Users,
  FolderKanban,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/finance", label: "Finance", icon: ReceiptText },
  { href: "/budget", label: "Budget & Reports", icon: AreaChart },
  { href: "/cash-bank", label: "Cash & Bank", icon: Landmark },
  { href: "/vendors", label: "Vendors", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <KanbanSquare className="size-8 text-primary" />
          <h1 className="text-xl font-semibold text-sidebar-foreground">ProdFin</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/')}
                icon={<item.icon />}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  {item.label}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
           <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                variant="outline"
                className="mt-4 !bg-primary/10 !text-primary hover:!bg-primary/20"
                icon={<Plus />}
              >
                <Link href="/project/new">
                  New Project
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-3 rounded-md p-2 transition-colors">
          <Avatar className="h-10 w-10">
            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint="profile picture" />}
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <p className="font-semibold truncate">John Doe</p>
            <Badge variant="outline" className="border-green-500 bg-transparent text-green-500 text-xs py-0 px-1.5 h-auto">Online</Badge>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
