# Etapa 1: Build da aplicação React (Create React App)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .

# Variáveis opcionais embutidas no bundle durante o build (Build Arguments no EasyPanel)
ARG REACT_APP_GA_MEASUREMENT_ID
ARG REACT_APP_CONTACT_WEBHOOK_URL
ARG REACT_APP_PARTNERS_WEBHOOK_URL

RUN npm run build

# Etapa 2: Servidor Nginx para arquivos estáticos
FROM nginx:alpine
# Copia o build gerado pelo react-scripts (pasta build) para o Nginx
COPY --from=builder /app/build /usr/share/nginx/html

# Script de inicialização para injetar variáveis de ambiente (ex.: EasyPanel Environment) em runtime
RUN printf '%s\n' \
  '#!/bin/sh' \
  'GA_ID="${REACT_APP_GA_MEASUREMENT_ID:-${GA_MEASUREMENT_ID:-}}"' \
  'GA_ID_SAFE=$(printf "%s" "$GA_ID" | tr -d "\r\n\"\\\\")' \
  'printf "window.__ENV__ = { GA_MEASUREMENT_ID: \"%s\" };\n" "$GA_ID_SAFE" > /usr/share/nginx/html/env-config.js' \
  > /docker-entrypoint.d/40-env-config.sh && chmod +x /docker-entrypoint.d/40-env-config.sh

# Configuração para suportar rotas SPA (/ e /parceiros) e evitar cache do env-config.js
RUN echo 'server { \
    listen 80; \
    location = /env-config.js { \
        root /usr/share/nginx/html; \
        add_header Cache-Control "no-store, no-cache, must-revalidate"; \
    } \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]