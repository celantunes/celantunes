# Etapa 1: Build da aplicação React + Vite
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Etapa 2: Servidor Nginx para arquivos estáticos
FROM nginx:alpine
# Copia o build gerado pelo Vite (pasta dist) para o Nginx
COPY --from=builder /app/dist /usr/share/nginx/html
# Configuração para suportar rotas do React Router (SPA)
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]