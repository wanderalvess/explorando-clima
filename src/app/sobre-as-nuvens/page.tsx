import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import { Cloud, Droplets, Wind, Palette, type LucideIcon } from "lucide-react";

const icons: { [key: string]: LucideIcon } = {
  'O que são Nuvens?': Droplets,
  'Como as Nuvens se Formam?': Cloud,
  'Por que elas Flutuam?': Wind,
  'As Cores das Nuvens': Palette,
};

export default function SobreAsNuvensPage() {
  const pageContent = content["sobre-as-nuvens"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="space-y-6">
        {pageContent.sections.map((section) => {
          const Icon = icons[section.title] || Droplets;
          return (
            <Card key={section.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  {section.text}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageLayout>
  );
}
