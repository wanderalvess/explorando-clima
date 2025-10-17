'use client';

import { useState } from 'react';
import { PageLayout } from '@/components/page-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { content } from '@/lib/content';
import Image from 'next/image';

type CloudType = {
  name: string;
  description: string;
  image?: string;
};

export default function TiposDeNuvensPage() {
  const pageContent = content['tipos-de-nuvens'];
  const [selectedCloud, setSelectedCloud] = useState<CloudType | null>(null);

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <Dialog>
        <div className="space-y-8">
          {pageContent.families.map((family) => (
            <div key={family.name}>
              <h2 className="text-2xl font-bold font-headline mb-4 text-foreground">
                {family.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {family.types.map((type) => (
                  <DialogTrigger
                    key={type.name}
                    asChild
                    onClick={() => setSelectedCloud(type)}
                  >
                    <Card className="overflow-hidden flex flex-col group cursor-pointer">
                      {type.image && (
                        <div className="relative h-48 w-full overflow-hidden">
                          <Image
                            src={type.image}
                            alt={`Imagem da nuvem ${type.name}`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="flex flex-col flex-grow p-4">
                        <CardTitle className="text-lg mb-2">{type.name}</CardTitle>
                        <CardContent className="p-0 flex-grow">
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                            {type.description}
                          </p>
                        </CardContent>
                      </div>
                    </Card>
                  </DialogTrigger>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selectedCloud && (
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">{selectedCloud.name}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start py-4">
                {selectedCloud.image && (
                    <div className="relative aspect-video rounded-md overflow-hidden">
                    <Image
                        src={selectedCloud.image}
                        alt={`Imagem da nuvem ${selectedCloud.name}`}
                        fill
                        className="object-cover"
                    />
                    </div>
                )}
                <div className="space-y-4">
                    <DialogDescription className="text-base leading-relaxed text-muted-foreground">
                        {selectedCloud.description}
                    </DialogDescription>
                </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </PageLayout>
  );
}
