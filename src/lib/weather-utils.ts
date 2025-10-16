import {
  Sun,
  Cloud,
  CloudRain,
  Cloudy,
  CloudLightning,
  CloudSun,
  CloudFog,
  Wind,
  CloudHail,
  CloudSnow,
  type LucideIcon,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const weatherIcons: { [key: string]: LucideIcon } = {
  ec: Cloud, // Encoberto com Chuvas Isoladas
  ci: CloudRain, // Chuvas Isoladas
  c: CloudRain, // Chuva
  in: Cloudy, // Instável
  pp: CloudRain, // Poss. de Pancadas de Chuva
  cm: CloudRain, // Chuva pela Manhã
  cn: CloudRain, // Chuva a Noite
  pt: CloudRain, // Pancadas de Chuva a Tarde
  pm: CloudRain, // Pancadas de Chuva pela Manhã
  np: CloudRain, // Nublado e Pancadas de Chuva
  pc: CloudRain, // Pancadas de Chuva
  pn: Cloudy, // Parcialmente Nublado
  cv: CloudLightning, // Chuvisco
  ch: CloudRain, // Chuvoso
  t: CloudLightning, // Tempestade
  ps: CloudSun, // Predomínio de Sol
  e: Cloud, // Encoberto
  n: Cloudy, // Nublado
  cl: Sun, // Céu Claro
  nv: CloudFog, // Nevoeiro
  g: CloudHail, // Granizo
  ne: CloudSnow, // Neve
  nd: Wind, // Não Definido
  pnt: CloudLightning, // Pancadas de Chuva a Tarde
  psc: CloudRain, // Possibilidade de Chuva
  pcm: CloudRain, // Possibilidade de Chuva pela Manhã
  pct: CloudRain, // Possibilidade de Chuva a Tarde
  pcn: CloudRain, // Possibilidade de Chuva a Noite
  npt: CloudLightning, // Nublado com Pancadas a Tarde
  npn: CloudLightning, // Nublado com Pancadas a Noite
  ncn: CloudLightning, // Nublado com Poss. de Chuva a Noite
  nct: CloudLightning, // Nublado com Poss. de Chuva a Tarde
  ncm: CloudLightning, // Nublado com Poss. de Chuva pela Manhã
  npm: CloudLightning, // Nublado com Pancadas pela Manhã
  npp: CloudRain, // Nublado com Possibilidade de Chuva
  vn: Wind, // Variação de Nebulosidade
  ct: CloudSun, // Chuva a Tarde
  ppn: CloudLightning, // Poss. de Pancadas de Chuva a Noite
  ppt: CloudLightning, // Poss. de Pancadas de Chuva a Tarde
  ppm: CloudLightning, // Poss. de Pancadas de Chuva pela Manhã
  lt: Wind, // Ligeiramente Nublado
  temp: Wind, // Temperatura
};

export const weatherDescriptions: { [key: string]: string } = {
    ec: 'Encoberto com Chuvas Isoladas',
    ci: 'Chuvas Isoladas',
    c: 'Chuva',
    in: 'Instável',
    pp: 'Poss. de Pancadas de Chuva',
    cm: 'Chuva pela Manhã',
    cn: 'Chuva a Noite',
    pt: 'Pancadas de Chuva a Tarde',
    pm: 'Pancadas de Chuva pela Manhã',
    np: 'Nublado e Pancadas de Chuva',
    pc: 'Pancadas de Chuva',
    pn: 'Parcialmente Nublado',
    cv: 'Chuvisco',
    ch: 'Chuvoso',
    t: 'Tempestade',
    ps: 'Predomínio de Sol',
    e: 'Encoberto',
    n: 'Nublado',
    cl: 'Céu Claro',
    nv: 'Nevoeiro',
    g: 'Granizo',
    ne: 'Neve',
    nd: 'Não Definido',
    pnt: 'Pancadas de Chuva a Tarde',
    psc: 'Possibilidade de Chuva',
    pcm: 'Possibilidade de Chuva pela Manhã',
    pct: 'Possibilidade de Chuva a Tarde',
    pcn: 'Possibilidade de Chuva a Noite',
    npt: 'Nublado com Pancadas a Tarde',
    npn: 'Nublado com Pancadas a Noite',
    ncn: 'Nublado com Poss. de Chuva a Noite',
    nct: 'Nublado com Poss. de Chuva a Tarde',
    ncm: 'Nublado com Poss. de Chuva pela Manhã',
    npm: 'Nublado com Pancadas pela Manhã',
    npp: 'Nublado com Possibilidade de Chuva',
    vn: 'Variação de Nebulosidade',
    ct: 'Chuva a Tarde',
    ppn: 'Poss. de Pancadas de Chuva a Noite',
    ppt: 'Poss. de Pancadas de Chuva a Tarde',
    ppm: 'Poss. de Pancadas de Chuva pela Manhã',
    lt: 'Ligeiramente Nublado',
};

export const getWeatherIcon = (abbr: string): LucideIcon => {
  return weatherIcons[abbr] || Wind;
};

export const getWeatherDescription = (abbr: string): string => {
    return weatherDescriptions[abbr] || 'Não definido';
}

export const formatDay = (dateString: string) => {
    try {
        const date = parseISO(dateString);
        return format(date, "EEE", { locale: ptBR });
    } catch(e) {
        return dateString;
    }
}

export const formatFullDate = (dateString: string) => {
    try {
        const date = parseISO(dateString);
        return format(date, "EEEE, dd 'de' MMMM", { locale: ptBR });
    } catch(e) {
        return dateString;
    }
}
