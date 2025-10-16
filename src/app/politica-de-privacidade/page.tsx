import { PageLayout } from "@/components/page-layout";
import { content } from "@/lib/content";

export default function PoliticaDePrivacidadePage() {
  const pageContent = content["politica-de-privacidade"];
  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="prose max-w-none text-muted-foreground dark:prose-invert prose-p:leading-relaxed prose-li:text-muted-foreground">
        {pageContent.text.split("\n\n").map((paragraph, index) => {
          if (paragraph.startsWith("1.")){
            return (
              <ol key={index} className="space-y-2">
                {paragraph.split('\n').map((item, i) => (
                  <li key={i}>{item.substring(item.indexOf('.') + 2)}</li>
                ))}
              </ol>
            )
          }
          return <p key={index}>{paragraph}</p>
        })}
      </div>
    </PageLayout>
  );
}
