'use client';

import { useEffect, useState } from 'react';
import { PageLayout } from '@/components/page-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Sun,
  Search,
  Loader,
  Thermometer,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  getWeatherData,
  type WeatherOutput,
} from '@/ai/flows/weather-flow';
import { getWeatherIcon, formatDay, formatFullDate, getWeatherDescription } from '@/lib/weather-utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { UvIndexChart } from '@/components/uv-index-chart';

export default function PrevisaoDoTempoPage() {
  const [city, setCity] = useState('Goiânia');
  const [searchCity, setSearchCity] = useState('Goiânia');
  const [weatherData, setWeatherData] = useState<WeatherOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (cityToFetch: string) => {
    setLoading(true);
    setError(null);
    setSearchCity(cityToFetch); 
    try {
      const data = await getWeatherData({ city: cityToFetch });
      if (data) {
        setWeatherData(data);
        setCity(data.nome);
      } else {
        setError(`Não foi possível encontrar a previsão do tempo para "${cityToFetch}". Verifique o nome da cidade e tente novamente.`);
        setWeatherData(null);
      }
    } catch (err) {
      setError('Ocorreu um erro ao buscar a previsão do tempo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCity.trim()) {
      fetchWeather(searchCity);
    }
  };
  
  const CurrentWeatherIcon = weatherData?.previsao[0]?.tempo ? getWeatherIcon(weatherData.previsao[0].tempo) : Sun;
  const currentTemp = weatherData?.previsao[0] ? Math.round((Number(weatherData.previsao[0].maxima) + Number(weatherData.previsao[0].minima)) / 2) : '-';

  return (
    <PageLayout
      title="Previsão do Tempo"
      description="Pesquise por uma cidade e veja a previsão do tempo para os próximos dias."
    >
      <div className="w-full space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Buscar Previsão do Tempo</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="Digite o nome da cidade"
                className="flex-grow"
              />
              <Button type="submit" className="flex items-center gap-2" disabled={loading}>
                {loading ? (
                  <Loader className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
                Buscar
              </Button>
            </form>
          </CardContent>
        </Card>

        {error && (
          <Alert variant="destructive">
            <AlertTitle>Erro</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {loading && !error && (
           <div className="flex justify-center items-center p-10">
              <Loader className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-4 text-muted-foreground">Buscando...</span>
           </div>
        )}

        {!loading && !error && weatherData && (
          <Card className="w-full animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl">
                Previsão para {weatherData.nome}, {weatherData.uf}
              </CardTitle>
              <CardDescription>{formatFullDate(weatherData.atualizacao)}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-4 sm:p-6 bg-primary/10 rounded-lg">
                <div className="flex items-center gap-4">
                  <CurrentWeatherIcon className="w-16 h-16 sm:w-20 sm:h-20 text-accent" />
                  <div>
                    <p className="text-5xl sm:text-6xl font-bold">{currentTemp}°C</p>
                    <p className="text-base sm:text-lg text-muted-foreground">
                      {getWeatherDescription(weatherData.previsao[0].tempo)}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 sm:gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-orange-500" />
                    <span>
                      Máx: {weatherData.previsao[0].maxima}°
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-sky-500" />
                    <span>
                      Mín: {weatherData.previsao[0].minima}°
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-yellow-500" />
                    <span>
                      IUV: {weatherData.previsao[0].iuv}
                    </span>
                  </div>
                </div>
              </div>

              <Separator />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Próximos dias</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {weatherData.previsao.slice(1, 5).map((forecast) => {
                       const ForecastIcon = getWeatherIcon(forecast.tempo);
                       return (
                        <div
                          key={forecast.dia}
                          className="flex flex-col items-center justify-center p-4 text-center rounded-lg bg-background border"
                        >
                          <p className="font-semibold text-base sm:text-lg">{formatDay(forecast.dia)}</p>
                          <ForecastIcon className="w-10 h-10 my-2 text-primary" />
                          <div className='flex gap-2 text-sm sm:text-base'>
                              <p className="font-bold text-foreground/80">{forecast.maxima}°</p>
                              <p className="font-bold text-muted-foreground/80">{forecast.minima}°</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 text-center">
                            {getWeatherDescription(forecast.tempo)}
                          </p>
                        </div>
                    )})}
                  </div>
                </div>

                <div>
                   <h3 className="text-lg font-semibold mb-4">Índice Ultravioleta (IUV)</h3>
                    <div className="h-60 w-full">
                       <UvIndexChart data={weatherData.previsao.slice(0, 5)} />
                    </div>
                </div>
              </div>


            </CardContent>
          </Card>
        )}
      </div>
      <p className="text-xs text-center text-muted-foreground mt-4 px-4">
        As informações de previsão do tempo são obtidas do CPTEC/INPE (Centro de Previsão de Tempo e Estudos Climáticos / Instituto Nacional de Pesquisas Espaciais).
      </p>
    </PageLayout>
  );
}