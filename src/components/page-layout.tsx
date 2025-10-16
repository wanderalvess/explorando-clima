import { type ReactNode } from "react";
import { Separator } from "@/components/ui/separator";

interface PageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function PageLayout({ title, description, children }: PageLayoutProps) {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 md:space-y-8 animate-fade-in">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline text-foreground">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl">{description}</p>
      </div>
      <Separator />
      <div className="space-y-6 md:space-y-8">{children}</div>
    </div>
  );
}
