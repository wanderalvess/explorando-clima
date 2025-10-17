import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import { Globe, Sun, Cloud, Thermometer, Umbrella, Snowflake } from "lucide-react";
import { type LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  'Clima Equatorial': Sun,
  'Clima Tropical': Umbrella,
  'Clima Tropical de Altitude': Thermometer,
  'Clima Tropical Atlântico (ou Úmido)': Cloud,
  'Clima Semiárido': Sun,
  'Clima Subtropical': Snowflake,
}

export default function ClimasDoBrasilPage() {
  const pageContent = content["climas-do-brasil"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {pageContent.sections.map((section) => {
          const Icon = iconMap[section.title] || Globe;
          return (
            <Card key={section.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {section.text}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </PageLayout>
  );
}
