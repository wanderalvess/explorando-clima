import { PageLayout } from "@/components/page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { content } from "@/lib/content";
import { Satellite, Cpu, UserCheck, type LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  '1. Coleta de Dados Globais': Satellite,
  '2. Modelagem por Supercomputadores': Cpu,
  '3. Análise e Interpretação Humana': UserCheck,
};

export default function ComoAPrevisaoEFeitaPage() {
  const pageContent = content["como-a-previsao-e-feita"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <Card>
        <CardContent className="p-4 md:p-8">
          <div className="relative">
            {/* Linha de conexão vertical */}
            <div className="absolute left-6 top-6 h-full w-0.5 bg-border -translate-x-1/2" aria-hidden="true"></div>

            <ul className="space-y-8">
              {pageContent.steps.map((step, index) => {
                const Icon = iconMap[step.title] || Satellite;
                const stepNumber = index + 1;
                return (
                  <li key={step.title} className="relative flex items-start gap-4">
                    <div className="flex-shrink-0 flex flex-col items-center">
                       <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl z-10">
                        {stepNumber}
                      </div>
                    </div>
                    <div className="flex-1 pt-2">
                       <div className="flex items-center gap-3 mb-2">
                         <Icon className="h-6 w-6 text-muted-foreground" />
                         <h3 className="text-lg font-semibold text-foreground">
                          {step.title.substring(step.title.indexOf(' ') + 1)}
                        </h3>
                       </div>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </CardContent>
      </Card>
    </PageLayout>
  );
}
