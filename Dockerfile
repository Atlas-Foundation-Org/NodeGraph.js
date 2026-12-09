
FROM node:20-alpine AS builder

WORKDIR /app


COPY package*.json ./


RUN npm install

COPY . .

RUN npm run build


FROM nginx:alpine

# Copie des fichiers compilés depuis l'étape 1
COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/index.html /usr/share/nginx/html/
COPY --from=builder /app/css /usr/share/nginx/html/css
COPY --from=builder /app/editor /usr/share/nginx/html/editor
COPY --from=builder /app/src /usr/share/nginx/html/src


EXPOSE 80


CMD ["nginx", "-g", "daemon off;"]