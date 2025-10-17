"use client";

import { useState, useEffect } from 'react';
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Sun } from "lucide-react";
import Link from "next/link";

export function Header() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
      {isMounted ? (
        <>
          <SidebarTrigger />
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Sun className="h-6 w-6 text-primary" />
              <h1 className="text-lg font-semibold text-foreground">
                Explorando o Clima
              </h1>
            </Link>
          </div>
        </>
      ) : (
        <div className="h-full w-full"></div>
      )}
    </header>
  );
}
