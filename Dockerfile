# Sitio estático de Construcciones ED.
# 1) Compila con Node (astro build → dist/). 2) Sirve dist/ con nginx en el puerto 80.
# En Dokploy: Application → Build Type "Dockerfile" → dominio apuntando al puerto 80.

FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY astro.config.mjs ./
COPY public ./public
COPY src ./src
RUN npm run build

FROM nginx:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q --spider http://127.0.0.1/ || exit 1
