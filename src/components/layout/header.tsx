"use client";

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Sun } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Header() {
  const { isMobile } = useSidebar();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      {isMobile && <SidebarTrigger />}
      <Link href="/" className={cn("flex items-center gap-2", !isMobile && "md:hidden")}>
        <Sun className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold text-foreground">
          Explorando o Clima
        </h1>
      </Link>
    </header>
  );
}
