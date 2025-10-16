import { PageLayout } from "@/components/page-layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { content } from "@/lib/content";

export default function FenomenosClimaticosPage() {
  const pageContent = content["fenomenos-climaticos"];

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <Accordion type="single" collapsible className="w-full">
        {pageContent.items.map((item) => (
          <AccordionItem key={item.name} value={item.name}>
            <AccordionTrigger className="text-lg">
              {item.name}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground leading-relaxed">
              {item.description}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </PageLayout>
  );
}
