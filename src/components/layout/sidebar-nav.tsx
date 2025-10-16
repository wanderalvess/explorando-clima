"use client";

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { footerNavItems, navItems } from "@/config/nav";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Sun } from "lucide-react";

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-semibold text-foreground">
            Explorando o Clima
          </h1>
        </Link>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.title}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex flex-col gap-1 text-sm p-2">
            {footerNavItems.map((item) => (
                 <Link key={item.href} href={item.href} className="text-muted-foreground hover:text-foreground transition-colors text-xs">
                    {item.title}
                 </Link>
            ))}
        </div>
      </SidebarFooter>
    </div>
  );
}
