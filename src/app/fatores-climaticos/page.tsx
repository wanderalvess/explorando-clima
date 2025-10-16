import { PageLayout } from "@/components/page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { content } from "@/lib/content";
import {
  Map,
  Mountain,
  Wind,
  Waves,
  Navigation,
  Globe,
  Sun,
} from "lucide-react";

const icons: { [key: string]: React.ElementType } = {
  Latitude: Globe,
  Altitude: Mountain,
  'Massas de Ar': Wind,
  'Continentalidade e Maritimidade': Waves,
  'Correntes Marítimas': Navigation,
  Relevo: Map,
};

export default function FatoresClimaticosPage() {
  const pageContent = content["fatores-climaticos"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <Card>
        <CardContent className="p-4 sm:p-6">
          <ul className="space-y-6">
            {pageContent.items.map((item) => {
              const Icon = icons[item.name] || Sun;
              return (
                <li key={item.name} className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary mt-1">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </PageLayout>
  );
}
