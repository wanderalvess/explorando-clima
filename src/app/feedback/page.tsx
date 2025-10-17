'use client';

import { useState } from 'react';
import { PageLayout } from '@/components/page-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader, Send } from 'lucide-react';
import { submitFeedback } from '@/ai/flows/feedback-flow';

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const result = await submitFeedback(feedback);
      if (result.success) {
        toast({
          title: 'Obrigado pelo seu feedback!',
          description: 'Sua opinião é muito importante para nós.',
        });
        setFeedback('');
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('Erro ao enviar feedback:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Algo deu errado.',
        description: 'Não foi possível enviar seu feedback. Tente novamente mais tarde.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageLayout
      title="Seu Feedback"
      description="Sua opinião é muito importante para nós! Deixe suas sugestões, críticas ou elogios abaixo."
    >
      <div className="flex justify-center">
        <Card className="w-full max-w-2xl">
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>Deixe sua mensagem</CardTitle>
              <CardDescription>
                Gostamos de ouvir o que você tem a dizer. Como podemos melhorar?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="feedback-message">Sua mensagem</Label>
                <Textarea
                  id="feedback-message"
                  placeholder="Digite seu feedback aqui..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={6}
                  disabled={isLoading}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={!feedback.trim() || isLoading} className="ml-auto">
                {isLoading ? (
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Send className="mr-2 h-4 w-4" />
                )}
                Enviar Feedback
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </PageLayout>
  );
}
