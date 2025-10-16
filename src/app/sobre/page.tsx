import { PageLayout } from "@/components/page-layout";
import { content } from "@/lib/content";

export default function SobrePage() {
  const pageContent = content.sobre;
  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="prose prose-lg max-w-none text-muted-foreground dark:prose-invert prose-p:leading-relaxed">
        {pageContent.text.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </PageLayout>
  );
}
