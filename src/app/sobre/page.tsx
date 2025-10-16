import { PageLayout } from "@/components/page-layout";
import { content } from "@/lib/content";

export default function SobrePage() {
  const pageContent = content.sobre;

  // Simple markdown-like renderer
  const renderText = (text: string) => {
    return text.split('\n').map((paragraph, index) => {
      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
        return <h3 key={index} className="text-xl font-semibold mt-6 mb-2 text-foreground">{paragraph.slice(2, -2)}</h3>;
      }
      if (paragraph.trim() === '') {
        return null; // Don't render empty paragraphs
      }
      return <p key={index} className="mb-4">{paragraph}</p>;
    });
  };

  return (
    <PageLayout title={pageContent.title} description={pageContent.description}>
      <div className="prose prose-lg max-w-none text-muted-foreground dark:prose-invert prose-p:leading-relaxed">
        {renderText(pageContent.text)}
      </div>
    </PageLayout>
  );
}
