
# PROPOSTA DE ESTRUTURA PARA O TRABALHO DE CONCLUSÃO DE CURSO (TCC)

**TÍTULO PROVISÓRIO:** Explorando o Clima: Desenvolvimento de uma Aplicação Web Educacional com Tecnologias Modernas e Inteligência Artificial

---

## 1. INTRODUÇÃO

A meteorologia e a climatologia são ciências que impactam diretamente o cotidiano da sociedade, desde a agricultura até o planejamento urbano. No entanto, muitos dos seus conceitos fundamentais e fenômenos complexos ainda são pouco acessíveis ao público geral e a estudantes de níveis básico e médio. A crescente digitalização da educação e o avanço das tecnologias web e de Inteligência Artificial (IA) abrem novas oportunidades para a criação de ferramentas de ensino mais dinâmicas, interativas e engajadoras.

Neste contexto, o presente trabalho detalha o desenvolvimento do "Explorando o Clima", uma aplicação web progressiva e educacional projetada para servir como uma plataforma centralizada para o aprendizado e a exploração de conceitos climáticos. A aplicação busca desmistificar a ciência do clima, combinando conteúdo informativo robusto com ferramentas interativas de ponta, como um chatbot especialista e um identificador de nuvens baseado em análise de imagem, ambos alimentados por modelos de Inteligência Artificial.

Este documento irá abordar a justificativa para a criação de tal ferramenta, os objetivos do projeto, a metodologia de desenvolvimento adotada, as tecnologias empregadas, e uma análise detalhada das funcionalidades implementadas, culminando na discussão dos resultados obtidos e das possibilidades futuras.

---

## 2. JUSTIFICATIVA

O ensino de Geografia e ciências correlatas frequentemente enfrenta o desafio de conectar conceitos teóricos a experiências práticas e observáveis. Fenômenos como a formação de nuvens, os diferentes tipos de clima e os fatores que os influenciam podem parecer abstratos quando limitados aos livros didáticos. Ferramentas digitais interativas têm o potencial de transpor essa barreira, permitindo que os usuários visualizem dados, interajam com modelos e apliquem conhecimento de forma prática.

O projeto "Explorando o Clima" se justifica pela necessidade de uma ferramenta educacional moderna e gratuita em língua portuguesa, que não apenas apresente informações de qualidade, mas que também utilize tecnologias emergentes, como a Inteligência Artificial, para criar uma experiência de aprendizado mais rica e personalizada. Ao integrar um assistente virtual e um analisador de imagens, a aplicação incentiva a curiosidade e a observação ativa do mundo ao redor, transformando o smartphone ou o computador em um laboratório meteorológico de bolso.

---

## 3. OBJETIVOS

### 3.1. Objetivo Geral

Desenvolver uma aplicação web educacional, interativa e de código aberto para o ensino e a divulgação de conceitos de meteorologia e climatologia, utilizando tecnologias modernas como Next.js e Inteligência Artificial generativa.

### 3.2. Objetivos Específicos

*   Estruturar e apresentar conteúdo didático sobre os principais temas da climatologia, como tipos de clima, fenômenos atmosféricos e fatores climáticos.
*   Implementar uma ferramenta de "Previsão do Tempo" que consuma e exiba dados de uma fonte oficial (CPTEC/INPE).
*   Desenvolver uma funcionalidade de "Clima Interativo", utilizando um modelo de linguagem de IA para responder perguntas dos usuários sobre o clima.
*   Criar uma ferramenta de "Identificador de Nuvens", que utilize um modelo de IA multimodal para analisar fotos enviadas pelos usuários.
*   Construir uma interface de usuário (UI) moderna, responsiva e intuitiva, utilizando componentes da biblioteca ShadCN UI e estilização com Tailwind CSS.
*   Garantir a manutenibilidade e a escalabilidade do projeto através do uso de TypeScript e de uma arquitetura de software bem definida.

---

## 4. METODOLOGIA E DESENVOLVIMENTO

O desenvolvimento do projeto seguiu uma metodologia ágil, com ciclos incrementais de implementação de funcionalidades. Cada funcionalidade foi planejada, desenvolvida, testada e integrada à aplicação principal. A pilha de tecnologias foi escolhida para maximizar a performance, a experiência do desenvolvedor e do usuário final.

### 4.1. Arquitetura e Tecnologias

*   **Framework Principal: Next.js (App Router)**
    *   A aplicação foi construída sobre o Next.js 14, utilizando a arquitetura do App Router. Essa escolha permitiu a renderização híbrida de componentes. **Server Components** foram usados para páginas de conteúdo estático e para buscar dados no servidor (como a previsão do tempo), otimizando o tempo de carregamento. **Client Components** (`'use client'`) foram empregados em páginas que necessitam de interatividade e estado, como o chat e o formulário de upload de imagem.

*   **Linguagem de Programação: TypeScript**
    *   O TypeScript foi utilizado em todo o projeto para adicionar tipagem estática ao JavaScript. Isso foi fundamental para garantir a integridade dos dados (especialmente nas interfaces com as APIs de IA e do CPTEC) e para evitar erros comuns em tempo de execução.

*   **Interface de Usuário (UI) e Estilo:**
    *   **ShadCN UI & Tailwind CSS**: A UI foi desenvolvida com componentes da biblioteca ShadCN UI, que são construídos sobre Radix UI e estilizados com Tailwind CSS. Essa combinação ofereceu um conjunto de componentes acessíveis e facilmente personalizáveis (botões, cards, diálogos), ao mesmo tempo em que permitiu total controle sobre o design através do `tailwind.config.ts` e do arquivo de CSS global.

*   **Inteligência Artificial (IA) com Genkit e Google AI:**
    *   A IA foi orquestrada com o **Genkit**, um framework do Google para desenvolvimento de aplicações com IA. Toda a lógica de IA foi encapsulada em **fluxos (`flows`)** executados no servidor (`'use server'`).
    *   Os modelos de IA utilizados são da família **Gemini**, fornecidos pela Google AI Platform.
    *   **Fluxos Implementados:**
        *   `weatherExpertChatFlow`: Recebe uma string (pergunta do usuário) e a insere em um *prompt* estruturado que instrui o modelo Gemini a atuar como um especialista em meteorologia.
        *   `identifyCloudFlow`: Recebe uma imagem como um *data URI*. Utiliza um *prompt* multimodal que combina texto (instruções) e a imagem enviada, solicitando ao modelo Gemini que retorne um objeto JSON estruturado com o tipo da nuvem, sua descrição e um nível de confiança.
        *   `weatherFlow`: Um fluxo que não utiliza IA, mas atua como um *backend* para buscar e processar os dados de previsão do tempo da API externa do CPTEC/INPE, tratando os dados XML e retornando um JSON limpo para o front-end.
        *   `feedbackFlow`: Recebe o feedback do usuário e o registra no console do servidor, servindo como uma base para futuras integrações com bancos de dados.

### 4.2. Estrutura do Projeto

O código-fonte foi organizado de forma modular para promover a separação de responsabilidades:
*   `src/app/`: Contém as rotas e os componentes de página principais.
*   `src/components/`: Componentes React reutilizáveis (ex: `PageLayout`).
*   `src/lib/`: Funções utilitárias, conteúdo estático (`content.ts`) e lógica de formatação.
*   `src/ai/`: Centraliza toda a lógica de IA, com os fluxos e a configuração do Genkit.
*   `src/config/`: Configurações de navegação e menus.

---

## 5. RESULTADOS E DISCUSSÃO

Nesta seção, você deve descrever e analisar as funcionalidades que foram implementadas.

*   **Páginas de Conteúdo Educacional**: Detalhar como o conteúdo foi estruturado no arquivo `content.ts` e como as páginas renderizam essas informações de forma dinâmica. A página "Tipos de Nuvens", com seu sistema de diálogo modal, é um ótimo exemplo de interatividade.

*   **Ferramenta de Previsão do Tempo**: Explicar como a ferramenta funciona, desde a entrada do usuário até a exibição dos dados. Mencionar a fonte dos dados (CPTEC/INPE) e como o `weatherFlow` processa as informações.

*   **Funcionalidades de IA**:
    *   **Clima Interativo**: Discutir a eficácia do chatbot. Ele consegue responder às perguntas de forma precisa? Quais são suas limitações?
    *   **Identificador de Nuvens**: Analisar a precisão do modelo de IA. Foram feitos testes com diferentes tipos de nuvens e qualidades de imagem? O "nível de confiança" retornado pela IA corresponde à realidade?

*   **Experiência do Usuário (UX)**: Avaliar a usabilidade da aplicação. A navegação é intuitiva? O design é agradável e funcional? A aplicação é responsiva e funciona bem em dispositivos móveis?

---

## 6. CONCLUSÃO

Aqui, você deve resumir os resultados do seu trabalho e refletir sobre o processo.

*   **Síntese dos Objetivos Alcançados**: Retome os objetivos específicos e mostre como cada um foi cumprido com as funcionalidades desenvolvidas.
*   **Contribuições do Trabalho**: Qual a importância do "Explorando o Clima"? Ele preenche uma lacuna no ensino de Geografia/Climatologia? Qual o potencial de uso em salas de aula?
*   **Desafios e Limitações**: Quais foram as maiores dificuldades durante o desenvolvimento? (Ex: lidar com a API do CPTEC, ajustar os *prompts* da IA para obter resultados precisos, garantir a responsividade).
*   **Trabalhos Futuros**: O que mais poderia ser feito?
    *   Salvar os feedbacks em um banco de dados (Firestore).
    *   Criar perfis de usuário para salvar suas cidades favoritas.
    *   Adicionar mais ferramentas interativas, como mapas de correntes marítimas ou de massas de ar.
    *   Expandir o conteúdo para incluir mudanças climáticas.

---

## 7. REFERÊNCIAS BIBLIOGRÁFICAS

Liste aqui todo o material que você usou como base teórica, incluindo livros de climatologia, documentação das tecnologias (Next.js, Genkit, Google AI), artigos científicos sobre o ensino de Geografia, e as fontes de dados (CPTEC/INPE).

*(Lembre-se de formatar de acordo com as normas da ABNT ou da sua instituição)*.

---
