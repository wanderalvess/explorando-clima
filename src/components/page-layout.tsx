import { type ReactNode } from "react";
import { Separator } from "@/components/ui/separator";

interface PageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function PageLayout({ title, description, children }: PageLayoutProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline text-foreground">
          {title}
        </h1>
        <p className="text-lg text-muted-foreground">{description}</p>
      </div>
      <Separator />
      <div className="space-y-8">{children}</div>
    </div>
  );
}
