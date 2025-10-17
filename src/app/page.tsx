import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { navItems } from "@/config/nav";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const features = navItems.filter((item) => item.href !== "/");

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline text-foreground">
          Bem-vindo ao Explorando o Clima!
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl">
          Sua central de conhecimento sobre meteorologia e climatologia.
          Navegue pelas seções abaixo para começar sua jornada de descoberta.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
        {features.map((item) => (
          <Link href={item.href} key={item.title} className="group">
            <Card className="h-full flex flex-col shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:border-primary/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">
                  {item.title}
                </CardTitle>
                <item.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <p className="text-sm text-muted-foreground flex-grow">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center text-sm font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span>Explorar</span>
                  <ArrowRight className="ml-1 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
