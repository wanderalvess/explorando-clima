import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import {
  Waves,
  Cloudy,
  Wind,
  CloudSun,
  CloudLightning,
  type LucideIcon,
} from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  "El Niño": Waves,
  "La Niña": Waves,
  Monções: Cloudy,
  "Frentes (Fria e Quente)": CloudSun,
  "Ciclones e Furacões": CloudLightning,
};

export default function FenomenosClimaticosPage() {
  const pageContent = content["fenomenos-climaticos"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {pageContent.items.map((item) => {
          const Icon = iconMap[item.name] || Wind;
          return (
            <Card key={item.name} className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  {item.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageLayout>
  );
}
