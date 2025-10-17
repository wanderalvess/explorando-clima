"use client";

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Sun } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "../ui/skeleton";

export function Header() {
  const { isMobile } = useSidebar();

  if (isMobile === undefined) {
    return (
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <Skeleton className="h-7 w-7" />
        <Skeleton className="h-6 w-24 md:hidden" />
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      {isMobile ? (
        <>
          <SidebarTrigger />
          <Link href="/" className="flex items-center gap-2">
            <Sun className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">
              Explorando o Clima
            </h1>
          </Link>
        </>
      ) : (
        <div className="h-full w-full"></div>
      )}
    </header>
  );
}
