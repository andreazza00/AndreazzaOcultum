# Andreazza Ocultum — site institucional

Página única (Next.js 16 + React 19 + TypeScript). Conteúdo todo em `src/data/site.ts`.

## Rodar
```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Onde editar
- Textos, preços, vídeos, fotos, depoimentos: `src/data/site.ts`
- Número do WhatsApp: `WHATSAPP_NUMBER` em `src/data/site.ts` (testar no celular antes de publicar)
- Visual: `src/app/globals.css`
- Seção sem conteúdo (ex.: `TESTIMONIALS` vazio) não aparece no site nem no menu

## Mídia
Vídeos (`public/videos`), pôsteres (`public/posters`) e fotos (`public/fotos`) já otimizados (vídeos sem áudio, 720x1280).
Vídeos com animais abrem desfocados, com aviso e só tocam depois do toque.

## Pendências do cliente
Procure `TODO(cliente)` em `src/data/site.ts`.
