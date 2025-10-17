import { PageLayout } from "@/components/page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { content } from "@/lib/content";
import {
  Thermometer,
  Gauge,
  Droplets,
  Wind,
  CloudRain,
  type LucideIcon,
} from "lucide-react";

const icons: { [key: string]: LucideIcon } = {
  Termômetro: Thermometer,
  Barômetro: Gauge,
  Higrômetro: Droplets,
  Anemômetro: Wind,
  Pluviômetro: CloudRain,
};

export default function InstrumentosMeteorologicosPage() {
  const pageContent = content["instrumentos-meteorologicos"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <Card>
        <CardContent className="p-4 sm:p-6">
          <ul className="space-y-6">
            {pageContent.instruments.map((instrument) => {
              const Icon = icons[instrument.name] || Thermometer;
              return (
                <li key={instrument.name} className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary mt-1">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {instrument.name}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      {instrument.description}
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
