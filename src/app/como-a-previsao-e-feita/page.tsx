import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import { Satellite, Cpu, UserCheck, type LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  '1. Coleta de Dados Globais': Satellite,
  '2. Modelagem por Supercomputadores': Cpu,
  '3. Análise e Interpretação Humana': UserCheck,
}

export default function ComoAPrevisaoEFeitaPage() {
  const pageContent = content["como-a-previsao-e-feita"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="space-y-6">
        {pageContent.steps.map((step) => {
          const Icon = iconMap[step.title] || Satellite;
          return (
            <Card key={step.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  {step.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  {step.text}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageLayout>
  );
}
