FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Vazios por padrão: o site fica na raiz de https://mwds.marciowendell.com.br.
# Com BASE_PATH, o build exige REGISTRY_URL (ver scripts/build-registry.ts).
ARG BASE_PATH=""
ARG REGISTRY_URL=""
ENV BASE_PATH=$BASE_PATH
ENV REGISTRY_URL=$REGISTRY_URL
RUN npm run build
# .gz ao lado de cada arquivo de texto, servidos pelo gzip_static do nginx.
RUN find out -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.txt' -o -name '*.json' -o -name '*.svg' \) -size +1k -exec gzip -9 -k {} +

FROM nginx:stable-alpine-slim
# Tira as páginas padrão da imagem (index.html e 50x.html): só o site fica servido.
RUN rm -rf /usr/share/nginx/html/*
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
