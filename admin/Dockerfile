FROM node:20-alpine AS base

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5175

# Commande par défaut : lancement du serveur de dev
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
