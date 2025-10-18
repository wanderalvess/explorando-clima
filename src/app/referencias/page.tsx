'use client';

import Link from 'next/link';
import { PageLayout } from '@/components/page-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { content } from '@/lib/content';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ReferenciasPage() {
  const pageContent = content.referencias;

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pageContent.items.map((item) => (
          <Card key={item.title} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg font-semibold">{item.title}</CardTitle>
                <Badge variant="secondary">{item.source}</Badge>
              </div>
              <CardDescription className="pt-2">{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow"></CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={item.href} target="_blank" rel="noopener noreferrer">
                  Acessar Recurso
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}
