
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { PageLayout } from '@/components/page-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader, AlertTriangle } from 'lucide-react';

type SatelliteChannel = {
  id: string;
  name: string;
  description: string;
};

// URL base das imagens de satélite do CPTEC/INPE
const BASE_URL = 'https://img.cptec.inpe.br/goes/goes16/retangulo_americasul';

// Função para obter a data e hora UTC em um determinado formato
const getUtcTimestamp = (date: Date) => {
  const year = date.getUTCFullYear();
  const month = (date.getUTCMonth() + 1).toString().padStart(2, '0');
  const day = date.getUTCDate().toString().padStart(2, '0');
  const hour = date.getUTCHours().toString().padStart(2, '0');
  const minutes = (Math.floor(date.getUTCMinutes() / 10) * 10).toString().padStart(2, '0');
  return { year, month, day, hour, minutes };
};

// Gera a URL para um determinado canal e data
const generateImageUrl = (channelId: string, date: Date) => {
  const { year, month, day, hour, minutes } = getUtcTimestamp(date);
  return `${BASE_URL}/${channelId}/${year}/${month}/${day}/${hour}${minutes}.jpg`;
};

const satelliteChannels: SatelliteChannel[] = [
  {
    id: 'realcado',
    name: 'Visível Realçado',
    description: 'Combina dados dos canais visível e infravermelho para realçar nuvens de tempestade (em tons de amarelo, vermelho e rosa), enquanto nuvens baixas aparecem em branco e o solo em seu tom natural.',
  },
  {
    id: 'vapor',
    name: 'Vapor d\'Água',
    description: 'Mostra a umidade nas camadas médias e altas da atmosfera. Áreas escuras indicam ar seco, enquanto áreas mais claras e brancas indicam maior umidade, útil para identificar frentes e tempestades.',
  },
  {
    id: 'infra_realcado',
    name: 'Infravermelho Realçado',
    description: 'Mede a temperatura do topo das nuvens. As cores são realçadas para destacar as nuvens mais frias (e geralmente mais altas e desenvolvidas), associadas a tempestades severas.',
  },
];


export default function SateliteAoVivoPage() {
  const [activeChannelId, setActiveChannelId] = useState(satelliteChannels[0].id);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const findLatestImage = useCallback(async (channelId: string) => {
    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    const now = new Date();
    let foundImage = false;

    // Tenta buscar a imagem dos últimos 4 intervalos de 10 minutos
    for (let i = 0; i < 4; i++) {
      const dateToTry = new Date(now.getTime() - i * 10 * 60 * 1000);
      const url = generateImageUrl(channelId, dateToTry);
      
      try {
        const response = await fetch(url, { method: 'HEAD' });
        if (response.ok) {
          setImageUrl(url);
          foundImage = true;
          break; 
        }
      } catch (e) {
        // Ignora erros de fetch (CORS, network), pois a próxima tentativa pode funcionar
      }
    }

    if (!foundImage) {
        setError(`A imagem mais recente para este canal pode ainda não estar disponível. Tente novamente em alguns minutos.`);
    }
    // O estado de loading é tratado no onLoad/onError do componente Image
  }, []);

  useEffect(() => {
    findLatestImage(activeChannelId);
  }, [activeChannelId, findLatestImage]);
  
  const activeChannel = satelliteChannels.find(c => c.id === activeChannelId) || satelliteChannels[0];

  return (
    <PageLayout
      title="Satélite ao Vivo"
      description="Acompanhe as condições do tempo na América do Sul com imagens quase em tempo real do satélite GOES-16."
    >
      <Card>
        <CardContent className="p-4 sm:p-6">
          <Tabs defaultValue={activeChannelId} onValueChange={setActiveChannelId}>
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 mb-4">
              {satelliteChannels.map((channel) => (
                <TabsTrigger key={channel.id} value={channel.id}>
                  {channel.name}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <TabsContent value={activeChannelId} className="space-y-4">
              <div className="aspect-video w-full bg-muted/30 border-2 border-dashed rounded-lg flex items-center justify-center relative overflow-hidden">
                {(isLoading || !imageUrl) && !error && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground z-10 bg-background/50 backdrop-blur-sm">
                        <Loader className="h-8 w-8 animate-spin" />
                        <p className="mt-2 text-sm">Carregando imagem...</p>
                    </div>
                )}
                 {error && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-destructive p-4 z-10 bg-background/50 backdrop-blur-sm">
                        <AlertTriangle className="h-8 w-8" />
                        <p className="mt-2 font-semibold">Falha ao carregar a imagem</p>
                        <p className='text-xs'>{error}</p>
                    </div>
                )}
                {imageUrl && (
                  <Image
                    key={imageUrl} // Garante que a imagem seja recarregada quando a URL muda
                    src={imageUrl}
                    alt={`Imagem de satélite - ${activeChannel.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                    className="object-contain"
                    onLoad={() => setIsLoading(false)}
                    onError={() => {
                        // Este onError é um fallback caso a verificação HEAD passe mas o GET falhe
                        setError(`Falha ao carregar a imagem de ${imageUrl}.`);
                        setIsLoading(false);
                    }}
                    priority
                  />
                )}
              </div>
               <Card className="bg-background/50">
                    <CardHeader>
                        <CardTitle className='text-lg'>Sobre este canal: {activeChannel.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>{activeChannel.description}</CardDescription>
                    </CardContent>
               </Card>
            </TabsContent>

          </Tabs>
        </CardContent>
      </Card>
       <p className="text-xs text-center text-muted-foreground mt-4 px-4">
        As imagens são fornecidas pelo CPTEC/INPE e atualizadas a cada 10 minutos. Pode haver um pequeno atraso na disponibilidade da imagem mais recente.
      </p>
    </PageLayout>
  );
}
