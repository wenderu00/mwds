FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Vazios por padrão (raiz). O workflow docker.yml passa /mwds para a imagem da VPS.
# Com BASE_PATH, o build exige REGISTRY_URL (ver scripts/build-registry.ts).
ARG BASE_PATH=""
ARG REGISTRY_URL=""
ENV BASE_PATH=$BASE_PATH
ENV REGISTRY_URL=$REGISTRY_URL
RUN npm run build

FROM caddy:2-alpine
COPY docker/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/out /srv
EXPOSE 80
