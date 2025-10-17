import type { Metadata } from "next";
import "./globals.css";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Header } from "@/components/layout/header";
import { Toaster } from "@/components/ui/toaster";
import { footerNavItems } from "@/config/nav";
import Link from "next/link";
import { Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Explorando o Clima",
  description: "Um aplicativo para explorar e aprender sobre o clima.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("font-sans antialiased")}>
        <SidebarProvider>
          <div className="flex min-h-dvh">
            <Sidebar className="border-r">
              <SidebarNav />
            </Sidebar>
            <SidebarInset>
              <div className="flex min-h-dvh flex-col">
                <Header />
                <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
                <footer className="border-t bg-background/80 px-6 py-4">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4" />
                      <span>© {new Date().getFullYear()} Explorando o Clima</span>
                    </div>
                    <nav className="flex gap-4 sm:gap-6">
                      {footerNavItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="hover:text-foreground transition-colors"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </footer>
              </div>
            </SidebarInset>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
