"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="md:hidden">
        {isClient && <SidebarTrigger />}
      </div>
      <div className="flex items-center gap-2 md:hidden">
        <Link href="/" className="flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-semibold text-foreground">
            Explorando o Clima
          </h1>
        </Link>
      </div>
    </header>
  );
}
