import { PageLayout } from "@/components/page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { content } from "@/lib/content";
import { ThermometerSun, Waves, Wind, type LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  'Ilhas de Calor Urbanas': ThermometerSun,
  'Inundações e Drenagem': Waves,
  'Poluição do Ar e Clima': Wind,
}

export default function ClimaECidadesPage() {
  const pageContent = content["clima-e-cidades"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <Card>
        <CardContent className="p-4 sm:p-6">
          <ul className="space-y-6">
            {pageContent.sections.map((section) => {
              const Icon = iconMap[section.title] || ThermometerSun;
              return (
                <li key={section.title} className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary mt-1">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {section.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      {section.text}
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
