
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PageLayout } from '@/components/page-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader, AlertTriangle } from 'lucide-react';

type SatelliteChannel = {
  id: string;
  name: string;
  url: string;
  description: string;
};

// URL base das imagens de satélite do CPTEC/INPE
const BASE_URL = 'https://img.cptec.inpe.br/goes/goes16/retangulo_americasul';

// Função para obter a data e hora UTC mais recente em intervalos de 10 minutos
const getLatestUtcTimestamp = () => {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = (now.getUTCMonth() + 1).toString().padStart(2, '0');
  const day = now.getUTCDate().toString().padStart(2, '0');
  const hour = now.getUTCHours().toString().padStart(2, '0');
  // Arredonda os minutos para o intervalo de 10 minutos anterior
  const minutes = (Math.floor(now.getUTCMinutes() / 10) * 10).toString().padStart(2, '0');

  return { year, month, day, hour, minutes };
};

const generateImageUrl = (channelId: string) => {
    const { year, month, day, hour, minutes } = getLatestUtcTimestamp();
    return `${BASE_URL}/${channelId}/${year}/${month}/${day}/${hour}${minutes}.jpg`;
};

const satelliteChannels: SatelliteChannel[] = [
  {
    id: 'realcado',
    name: 'Visível Realçado',
    url: generateImageUrl('realcado'),
    description: 'Combina dados dos canais visível e infravermelho para realçar nuvens de tempestade (em tons de amarelo, vermelho e rosa), enquanto nuvens baixas aparecem em branco e o solo em seu tom natural.',
  },
  {
    id: 'vapor',
    name: 'Vapor d\'Água',
    url: generateImageUrl('vapor'),
    description: 'Mostra a umidade nas camadas médias e altas da atmosfera. Áreas escuras indicam ar seco, enquanto áreas mais claras e brancas indicam maior umidade, útil para identificar frentes e tempestades.',
  },
  {
    id: 'infra_realcado',
    name: 'Infravermelho Realçado',
    url: generateImageUrl('infra_realcado'),
    description: 'Mede a temperatura do topo das nuvens. As cores são realçadas para destacar as nuvens mais frias (e geralmente mais altas e desenvolvidas), associadas a tempestades severas.',
  },
];


export default function SateliteAoVivoPage() {
  const [activeChannel, setActiveChannel] = useState(satelliteChannels[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
  }, [activeChannel]);

  return (
    <PageLayout
      title="Satélite ao Vivo"
      description="Acompanhe as condições do tempo na América do Sul com imagens quase em tempo real do satélite GOES-16."
    >
      <Card>
        <CardContent className="p-4 sm:p-6">
          <Tabs defaultValue={activeChannel.id} onValueChange={(value) => {
            const newChannel = satelliteChannels.find(c => c.id === value);
            if (newChannel) setActiveChannel(newChannel);
          }}>
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 mb-4">
              {satelliteChannels.map((channel) => (
                <TabsTrigger key={channel.id} value={channel.id}>
                  {channel.name}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {satelliteChannels.map((channel) => (
              <TabsContent key={channel.id} value={channel.id}>
                <div className="space-y-4">
                  <div className="aspect-video w-full bg-muted/30 border-2 border-dashed rounded-lg flex items-center justify-center relative overflow-hidden">
                    {isLoading && (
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
                    <Image
                      src={channel.url}
                      alt={`Imagem de satélite - ${channel.name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 80vw"
                      className="object-contain"
                      onLoad={() => setIsLoading(false)}
                      onError={() => {
                        setError(`A imagem mais recente para este canal (${channel.name}) pode ainda não estar disponível. Tente novamente em alguns minutos.`);
                        setIsLoading(false);
                      }}
                      priority
                    />
                  </div>
                   <Card className="bg-background/50">
                        <CardHeader>
                            <CardTitle className='text-lg'>Sobre este canal: {channel.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription>{channel.description}</CardDescription>
                        </CardContent>
                   </Card>
                </div>
              </TabsContent>
            ))}

          </Tabs>
        </CardContent>
      </Card>
       <p className="text-xs text-center text-muted-foreground mt-4 px-4">
        As imagens são fornecidas pelo CPTEC/INPE e atualizadas a cada 10 minutos. Pode haver um pequeno atraso na disponibilidade da imagem mais recente.
      </p>
    </PageLayout>
  );
}
