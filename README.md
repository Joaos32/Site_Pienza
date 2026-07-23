# PIENZA — Iluminação arquitetural

Experiência institucional premium criada para a PIENZA, linha de iluminação de alto padrão da Nitrolux.

## Stack

- React 19 + TypeScript
- Vite
- Framer Motion
- Lucide Icons
- CSS responsivo com design tokens

## Executar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Experiência

- Hero cinematográfico com arte original
- Loading screen, indicador de progresso e transições
- Catálogo filtrável e favoritos
- Configurador interativo de temperatura de cor e acabamento
- Tema claro/escuro
- Navegação responsiva
- Suporte a `prefers-reduced-motion`
- Metadados Open Graph, Twitter Card, sitemap e robots

## Estrutura

```text
src/
  App.tsx       Componentes e lógica da experiência
  main.tsx      Bootstrap React
  styles.css    Sistema visual responsivo
public/
  images/       Ativos de campanha
```

Os componentes foram mantidos coesos para esta primeira entrega. Em uma evolução para catálogo completo, devem ser separados por domínio (`catalog`, `products`, `contact`) e conectados à API FastAPI.
