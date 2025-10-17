'use client';

import { useState, useRef, ChangeEvent } from 'react';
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
import { Input } from '@/components/ui/input';
import {
  identifyCloud,
  type IdentifyCloudOutput,
} from '@/ai/flows/identify-cloud-flow';
import Image from 'next/image';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import { Upload, Loader, Cloud, Sparkles, HelpCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function IdentificadorDeNuvensPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [result, setResult] = useState<IdentifyCloudOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setImagePreview(URL.createObjectURL(file));
        setImageData(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdentifyClick = async () => {
    if (!imageData) {
      setError('Por favor, selecione uma imagem primeiro.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await identifyCloud({ photoDataUri: imageData });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(
        'Ocorreu um erro ao tentar identificar a nuvem. Tente novamente mais tarde.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <PageLayout
      title="Identificador de Nuvens"
      description="Envie uma foto do céu e deixe a nossa IA identificar o tipo de nuvem para você."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>1. Envie uma Imagem</CardTitle>
            <CardDescription>
              Escolha uma foto nítida do céu para obter a melhor identificação.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="w-full aspect-video border-2 border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-center bg-muted/20 overflow-hidden">
              {imagePreview ? (
                <Image
                  src={imagePreview}
                  alt="Pré-visualização da nuvem"
                  width={600}
                  height={400}
                  className="object-contain w-full h-full"
                />
              ) : (
                <div className="text-center text-muted-foreground p-4">
                  <Upload className="mx-auto h-12 w-12" />
                  <p className="mt-2 text-sm">
                    Sua imagem aparecerá aqui.
                  </p>
                </div>
              )}
            </div>
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              ref={fileInputRef}
              className="hidden"
            />
            <Button
              onClick={handleUploadClick}
              variant="outline"
              className="w-full"
            >
              <Upload className="mr-2 h-4 w-4" />
              Escolher Arquivo
            </Button>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleIdentifyClick}
              disabled={!imageData || loading}
              className="w-full"
            >
              {loading ? (
                <Loader className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Identificar Nuvem
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Erro na Análise</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!result && loading && (
            <Card className="flex flex-col items-center justify-center p-8 text-center animate-pulse">
                <Loader className="h-10 w-10 text-primary animate-spin" />
                <p className="mt-4 font-medium text-muted-foreground">
                    Analisando a imagem...
                </p>
                <p className="text-sm text-muted-foreground/80">
                    A IA está observando o céu. Isso pode levar alguns segundos.
                </p>
            </Card>
          )}

          {!result && !loading && !error && (
             <Card className="flex flex-col items-center justify-center p-8 text-center border-dashed">
                <Cloud className="h-10 w-10 text-muted-foreground/50" />
                <p className="mt-4 font-medium text-muted-foreground">
                    O resultado da análise aparecerá aqui.
                </p>
            </Card>
          )}

          {result && (
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Resultado da Análise</span>
                  <Sparkles className="h-6 w-6 text-accent" />
                </CardTitle>
                <CardDescription>
                  A IA identificou a seguinte nuvem na sua imagem:
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary">
                        <Cloud className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-foreground">
                            {result.cloudType}
                        </h3>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">Confiança:</span>
                    <Badge variant={result.confidence === 'Alta' ? 'default' : result.confidence === 'Média' ? 'secondary' : 'destructive'}>
                        {result.confidence}
                    </Badge>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {result.description}
                </p>
              </CardContent>
               <CardFooter>
                 <p className="text-xs text-muted-foreground">
                    Lembre-se: esta é uma análise gerada por IA e pode conter imprecisões.
                 </p>
               </CardFooter>
            </Card>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
