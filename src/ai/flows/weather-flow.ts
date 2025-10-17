'use server';
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { parseStringPromise } from 'xml2js';
import { Buffer } from 'buffer';

const WeatherInputSchema = z.object({
  city: z.string().describe('O nome da cidade para buscar a previsão do tempo.'),
});
export type WeatherInput = z.infer<typeof WeatherInputSchema>;

const DailyForecastSchema = z.object({
  dia: z.string(),
  tempo: z.string(),
  maxima: z.string(),
  minima: z.string(),
  iuv: z.string(),
});

const WeatherOutputSchema = z.object({
  nome: z.string(),
  uf: z.string(),
  atualizacao: z.string(),
  previsao: z.array(DailyForecastSchema),
});
export type WeatherOutput = z.infer<typeof WeatherOutputSchema>;

export async function getWeatherData(
  input: WeatherInput
): Promise<WeatherOutput | null> {
  return weatherFlow(input);
}

const weatherFlow = ai.defineFlow(
  {
    name: 'weatherFlow',
    inputSchema: WeatherInputSchema,
    outputSchema: z.nullable(WeatherOutputSchema),
  },
  async ({ city }) => {
    try {
      // Normalize city name: remove accents
      const normalizedCity = city
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      // 1. Find city ID
      const citySearchUrl = `https://servicos.cptec.inpe.br/XML/listaCidades?city=${encodeURIComponent(
        normalizedCity
      )}`;
      const citySearchResponse = await fetch(citySearchUrl);
      if (!citySearchResponse.ok) {
        console.error('Error fetching city list:', citySearchResponse.statusText);
        return null;
      }
      
      const citySearchXmlBuffer = await citySearchResponse.arrayBuffer();
      const citySearchXml = Buffer.from(citySearchXmlBuffer).toString('latin1');
      
      if (!citySearchXml || citySearchXml.trim() === '') {
        console.error('Empty response from city list API for:', city);
        return null;
      }

      const citySearchResult = await parseStringPromise(citySearchXml, {
        explicitArray: false,
        ignoreAttrs: true,
      });

      if (
        !citySearchResult.cidades ||
        !citySearchResult.cidades.cidade
      ) {
        console.error('City not found:', city);
        return null;
      }
      
      const cityData = Array.isArray(citySearchResult.cidades.cidade) ? citySearchResult.cidades.cidade[0] : citySearchResult.cidades.cidade;
      const cityId = cityData.id;


      // 2. Fetch weather forecast
      const forecastUrl = `https://servicos.cptec.inpe.br/XML/cidade/${cityId}/previsao.xml`;
      const forecastResponse = await fetch(forecastUrl);
      if (!forecastResponse.ok) {
        console.error('Error fetching forecast:', forecastResponse.statusText);
        return null;
      }
      const forecastXmlBuffer = await forecastResponse.arrayBuffer();
      const forecastXml = Buffer.from(forecastXmlBuffer).toString('latin1');

      const forecastResult = await parseStringPromise(forecastXml, {
        explicitArray: false,
        ignoreAttrs: true,
      });

      const forecast = forecastResult.cidade;

      if (!forecast) {
        console.error('Forecast data not found for city ID:', cityId);
        return null;
      }

      return {
        nome: forecast.nome,
        uf: forecast.uf,
        atualizacao: forecast.atualizacao,
        previsao: Array.isArray(forecast.previsao)
          ? forecast.previsao
          : [forecast.previsao],
      };
    } catch (error) {
      console.error('An error occurred in weatherFlow:', error);
      return null;
    }
  }
);
