import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import { Globe } from "lucide-react";

export default function ClimasDoBrasilPage() {
  const pageContent = content["climas-do-brasil"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {pageContent.sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Globe className="h-5 w-5 text-primary" />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {section.text}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}
