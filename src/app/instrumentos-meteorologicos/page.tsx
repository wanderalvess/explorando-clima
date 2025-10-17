import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import {
  Thermometer,
  Gauge,
  Droplets,
  Wind,
  CloudRain,
  Sun,
  Navigation,
  AreaChart,
  type LucideIcon,
} from "lucide-react";

const icons: { [key: string]: LucideIcon } = {
  Termômetro: Thermometer,
  Barômetro: Gauge,
  Higrômetro: Droplets,
  Anemômetro: Wind,
  Pluviômetro: CloudRain,
  Heliógrafo: Sun,
  Biruta: Navigation,
  Barógrafo: AreaChart,
};

export default function InstrumentosMeteorologicosPage() {
  const pageContent = content["instrumentos-meteorologicos"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {pageContent.instruments.map((instrument) => {
          const Icon = icons[instrument.name] || Thermometer;
          return (
            <Card key={instrument.name}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  {instrument.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {instrument.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageLayout>
  );
}
