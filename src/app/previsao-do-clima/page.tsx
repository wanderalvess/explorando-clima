"use client";

import { useState } from "react";
import { PageLayout } from "@/components/page-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sun,
  Cloud,
  CloudRain,
  Cloudy,
  Thermometer,
  Wind,
  Droplets,
  type LucideIcon,
  CloudLightning,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type DailyForecast = {
  day: string;
  Icon: LucideIcon;
  temp: string;
  description: string;
};

const forecastData: DailyForecast[] = [
  { day: "Ter", Icon: Cloudy, temp: "22°", description: "Nublado" },
  { day: "Qua", Icon: CloudRain, temp: "20°", description: "Chuva" },
  { day: "Qui", Icon: CloudLightning, temp: "19°", description: "Tempestade" },
  { day: "Sex", Icon: Cloudy, temp: "21°", description: "Nublado" },
  { day: "Sáb", Icon: Sun, temp: "25°", description: "Ensolarado" },
];

export default function PrevisaoDoClimaPage() {
  const [city, setCity] = useState("São Paulo");
  const [searchCity, setSearchCity] = useState("São Paulo");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui viria a lógica para buscar a cidade numa API de clima
    setCity(searchCity);
    alert(`Buscando dados para: ${searchCity}`);
  };

  return (
    <PageLayout
      title="Previsão do Clima"
      description="Pesquise por uma cidade e veja a previsão do tempo para os próximos dias."
    >
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Buscar Previsão do Tempo</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <Input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Digite o nome da cidade"
              className="flex-grow"
            />
            <Button type="submit" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Buscar
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="w-full">
        <CardHeader>
          <CardTitle>Previsão para {city}, SP</CardTitle>
          <CardDescription>Segunda-feira, 24 de Junho</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Current Weather */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 bg-primary/10 rounded-lg">
            <div className="flex items-center gap-4">
              <Sun className="w-16 h-16 text-accent" />
              <div>
                <p className="text-6xl font-bold">24°C</p>
                <p className="text-lg text-muted-foreground">Ensolarado</p>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4" />
                <span>Umidade: 60%</span>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4" />
                <span>Vento: 10 km/h</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* 5-Day Forecast */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Próximos 5 dias</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {forecastData.map((forecast) => (
                <Card
                  key={forecast.day}
                  className="flex flex-col items-center justify-center p-4 text-center bg-background"
                >
                  <p className="font-semibold text-lg">{forecast.day}</p>
                  <forecast.Icon className="w-10 h-10 my-2 text-primary" />
                  <p className="font-bold text-xl">{forecast.temp}</p>
                  <p className="text-xs text-muted-foreground">
                    {forecast.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </PageLayout>
  );
}
