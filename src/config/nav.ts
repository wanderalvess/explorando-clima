'use client';

import {
  type LucideIcon,
  Home,
  Globe,
  Clock,
  Sliders,
  Wind,
  Cloud,
  CloudSun,
  CalendarDays,
  Bot,
  Camera,
  Building2,
  DraftingCompass,
  Microscope,
  MessageSquare,
  Library,
} from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const navItems: NavItem[] = [
  {
    title: 'Página Inicial',
    href: '/',
    icon: Home,
    description: 'Navegue pelas principais seções do aplicativo.',
  },
  {
    title: 'Previsão do Tempo',
    href: '/previsao-do-clima',
    icon: CalendarDays,
    description: 'Pesquise e veja a previsão do tempo para sua cidade.',
  },
  {
    title: 'Clima Interativo',
    href: '/clima-interativo',
    icon: Bot,
    description: 'Converse com um especialista em IA sobre o clima.',
  },
  {
    title: 'Identificador de Nuvens',
    href: '/identificador-de-nuvens',
    icon: Camera,
    description: 'Envie uma foto e deixe a IA identificar o tipo de nuvem.',
  },
  {
    title: 'Climas do Brasil',
    href: '/climas-do-brasil',
    icon: Globe,
    description: 'Informações sobre os diferentes climas do Brasil.',
  },
  {
    title: 'Tempo e Clima',
    href: '/tempo-e-clima',
    icon: Clock,
    description: 'Diferenças entre os conceitos de tempo e clima.',
  },
  {
    title: 'Fatores Climáticos',
    href: '/fatores-climaticos',
    icon: Sliders,
    description: 'Fatores que influenciam o clima.',
  },
  {
    title: 'Fenômenos Climáticos',
    href: '/fenomenos-climaticos',
    icon: Wind,
    description: 'Descrições de diferentes fenômenos climáticos.',
  },
  {
    title: 'Sobre as Nuvens',
    href: '/sobre-as-nuvens',
    icon: Cloud,
    description: 'O que são as nuvens e como se formam.',
  },
  {
    title: 'Tipos de Nuvens',
    href: '/tipos-de-nuvens',
    icon: CloudSun,
    description: 'Descrições dos diferentes tipos de nuvens.',
  },
  {
    title: 'Clima e Cidades',
    href: '/clima-e-cidades',
    icon: Building2,
    description: 'Como o ambiente urbano e o clima se influenciam mutuamente.',
  },
  {
    title: 'Como a Previsão é Feita',
    href: '/como-a-previsao-e-feita',
    icon: DraftingCompass,
    description: 'Descubra a ciência e a tecnologia por trás da previsão do tempo.'
  },
  {
    title: 'Instrumentos Meteorológicos',
    href: '/instrumentos-meteorologicos',
    icon: Microscope,
    description: 'Conheça as ferramentas usadas para medir as condições do tempo.'
  },
  {
    title: 'Referências',
    href: '/referencias',
    icon: Library,
    description: 'Acesse materiais de estudo e fontes externas para aprofundar seu conhecimento.'
  }
];

export const footerNavItems: { title: string; href: string }[] = [
  {
    title: 'Sobre o Aplicativo',
    href: '/sobre',
  },
  {
    title: 'Feedback',
    href: '/feedback',
  },
  {
    title: 'Termos de Uso',
    href: '/termos-de-uso',
  },
  {
    title: 'Política de Privacidade',
    href: '/politica-de-privacidade',
  },
];
