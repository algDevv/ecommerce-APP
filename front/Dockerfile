FROM node:20-alpine AS base

WORKDIR /usr/src/app

# Build arg pour la variable VITE_API_BASE_URL
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

# Commande par défaut : lancement du serveur de dev
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
