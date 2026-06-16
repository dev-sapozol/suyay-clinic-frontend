# ──────────────────────────────────────────────────────────────────────────────
# Stage 1 — Builder
# Installs dependencies and builds the static files.
# ──────────────────────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --prefer-offline

# Usage: docker build --build-arg VITE_API_BASE_URL=https://api.suyayclinic.pe
ARG VITE_API_BASE_URL
ARG VITE_APP_NAME="Suyay Clinic"
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_APP_NAME=$VITE_APP_NAME

COPY . .

RUN npm run build

# ──────────────────────────────────────────────────────────────────────────────
# Stage 2 — Runner
# Serves the compiled output with Nginx. No Node.js in this stage.
# The final image is only ~25MB (nginx:alpine).
# ──────────────────────────────────────────────────────────────────────────────
FROM nginx:1.27-alpine AS runner

RUN rm -rf /usr/share/nginx/html/*

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
