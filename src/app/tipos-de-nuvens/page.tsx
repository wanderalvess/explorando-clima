import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import Image from "next/image";

export default function TiposDeNuvensPage() {
  const pageContent = content["tipos-de-nuvens"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="space-y-8">
        {pageContent.families.map((family) => (
          <div key={family.name}>
            <h2 className="text-2xl font-bold font-headline mb-4 text-foreground">
              {family.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {family.types.map((type) => {
                return (
                  <Card key={type.name} className="overflow-hidden flex flex-col">
                    {type.image && (
                      <div className="relative h-48 w-full">
                        <Image
                          src={type.image}
                          alt={`Imagem da nuvem ${type.name}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col flex-grow">
                      <CardHeader>
                        <CardTitle className="text-lg">{type.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {type.description}
                        </p>
                      </CardContent>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
