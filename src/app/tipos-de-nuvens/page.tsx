import { PageLayout } from "@/components/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { content } from "@/lib/content";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { ImagePlaceholder } from "@/lib/placeholder-images";

export default function TiposDeNuvensPage() {
  const pageContent = content["tipos-de-nuvens"];

  const getImage = (id: string): ImagePlaceholder | undefined => {
    return PlaceHolderImages.find((img) => img.id === id);
  };

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="space-y-8">
        {pageContent.families.map((family) => (
          <div key={family.name}>
            <h2 className="text-2xl font-bold font-headline mb-4">
              {family.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {family.types.map((type) => {
                const image = getImage(type.image);
                return (
                  <Card key={type.name} className="overflow-hidden">
                    {image && (
                      <div className="relative h-40 w-full">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle>{type.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">
                        {type.description}
                      </p>
                    </CardContent>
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
