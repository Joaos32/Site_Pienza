# PIENZA — Iluminação Arquitetural

Experiência institucional premium desenvolvida para a **PIENZA**, linha de iluminação de alto padrão da Nitrolux.

O projeto combina **React, TypeScript, animações e design responsivo** para criar uma presença digital focada em produto, experiência visual e navegação moderna.

## Visão geral

A proposta do projeto é apresentar uma marca de iluminação arquitetural de forma mais sofisticada do que um catálogo tradicional, utilizando recursos de interação para aproximar a experiência digital da linguagem visual de arquitetura e interiores.

Além da apresentação institucional, a aplicação inclui navegação por produtos, filtros, favoritos e um configurador interativo de características visuais.

## Tecnologias

- **React 19**
- **TypeScript**
- **Vite**
- **Framer Motion**
- **Lucide Icons**
- **CSS responsivo com design tokens**

## Funcionalidades

- Hero visual com apresentação da marca;
- loading screen e indicador de progresso;
- transições e animações com Framer Motion;
- catálogo de produtos com filtros;
- sistema de favoritos;
- configurador interativo de temperatura de cor e acabamento;
- tema claro e escuro;
- navegação responsiva para desktop e dispositivos móveis;
- suporte a `prefers-reduced-motion`;
- metadados Open Graph e Twitter Card;
- sitemap e robots para indexação.

## Destaques técnicos

### Frontend moderno

A interface é construída com React e TypeScript, utilizando tipagem estática para tornar a evolução do código mais segura e previsível.

### Experiência e animações

O Framer Motion é utilizado para criar transições e interações sem transformar as animações em barreira de acessibilidade. Usuários que configuram redução de movimento no sistema operacional têm essa preferência respeitada.

### Responsividade

O layout foi estruturado para funcionar em diferentes tamanhos de tela, mantendo hierarquia visual e navegação adaptada para dispositivos móveis.

### SEO e compartilhamento

A aplicação inclui metadados para mecanismos de busca e compartilhamento em redes sociais, além de arquivos `sitemap` e `robots`.

## Competências demonstradas

Este projeto demonstra experiência prática com:

- React e TypeScript;
- construção de interfaces responsivas;
- componentização;
- animações de interface;
- experiência do usuário;
- acessibilidade web;
- gerenciamento de estado de interface;
- catálogo e filtragem de produtos;
- otimização da apresentação de uma aplicação para produção.

## Estrutura

```text
src/
  App.tsx       Componentes e lógica da experiência
  main.tsx      Bootstrap React
  styles.css    Sistema visual responsivo

public/
  images/       Ativos de campanha
```

Os componentes foram mantidos coesos nesta versão. Uma evolução natural para um catálogo maior é separar os módulos por domínio, por exemplo:

```text
src/
  components/
  features/
    catalog/
    products/
    favorites/
    contact/
  services/
  hooks/
```

## Como executar

### Pré-requisitos

- Node.js
- npm

### Instalação

```bash
git clone https://github.com/Joaos32/Site_Pienza.git
cd Site_Pienza
npm install
```

### Desenvolvimento

```bash
npm run dev
```

### Build de produção

```bash
npm run build
```

### Pré-visualização do build

```bash
npm run preview
```

## Próximas evoluções

- separação dos componentes por domínio;
- integração do catálogo com uma API;
- carregamento dinâmico de produtos;
- ampliação dos filtros e configurações do catálogo;
- inclusão de testes automatizados para fluxos principais.

## Autor

**João Vitor Silva Santos**

- GitHub: [@Joaos32](https://github.com/Joaos32)
- LinkedIn: [João Vitor Silva Santos](https://www.linkedin.com/in/joao-vitor-silva-santos/)
- E-mail: joaovitorsilvasantos3255@gmail.com

---

Este projeto faz parte do meu portfólio profissional e demonstra a construção de uma experiência frontend moderna aplicada a um contexto real de produto e marca.