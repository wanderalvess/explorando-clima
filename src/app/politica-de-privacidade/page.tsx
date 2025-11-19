import { PageLayout } from "@/components/page-layout";
import { content } from "@/lib/content";

export default function PoliticaDePrivacidadePage() {
  const pageContent = content["politica-de-privacidade"];
  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="prose max-w-none text-muted-foreground dark:prose-invert prose-p:leading-relaxed prose-li:text-muted-foreground prose-headings:text-foreground">
        {pageContent.sections.map((section, index) => (
          <div key={index}>
            <h3 className="text-xl font-semibold">{section.title}</h3>
            {Array.isArray(section.content) ? (
              section.content.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))
            ) : (
              <p>{section.content}</p>
            )}
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
