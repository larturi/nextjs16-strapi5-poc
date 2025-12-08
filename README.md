# PoC Next 16 / Strapi 5

Video midudev: <https://www.youtube.com/watch?v=VosHdPQr6nI>

## Tecnologies

- Next.js 16
- Strapi 5
- Next Cache / Cache Components
- Next Proxy
- Zod
- SQLite

## Setup

### Backend (Strapi)

```bash
cd backend-strapi

pnpm install

pnpm run develop
```

### Frontend (Next)

```bash
cd frontend

pnpm install

pnpm run dev
```

### Notes

#### Deploy Strapi

- Para deploy en prod se recomienda Strapi Cloud que tiene tier gratuito.
- Al momento de crear la instancia en Strapi Cloud, recordar indicar que use el path backend-strapi
- Luego de crear la instancia en Strapi Cloud (en base al repo github), hay que crear un `transfer token` desde Strapi Cloud para transferir el contenido creado desde local:
  - `pnpm strapi transfer`

#### Deploy Vercel

- Para el deploy en vercel referenciar el path `frontend`
- Recordar agregar la variable de entorno `NEXT_PUBLIC_STRAPI_API_URL`
