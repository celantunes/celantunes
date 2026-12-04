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
# Configuração para suportar rotas SPA (/ e /parceiros)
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