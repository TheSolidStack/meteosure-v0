# ----------------------------------------------------------------------
# STAGE 1 : BUILDER (Environnement de compilation)
# Utilise une image Node avec les outils de développement pour le build
# ----------------------------------------------------------------------
# Utilisation de l'image officielle node:lts-alpine comme base
FROM node:lts-alpine AS builder

# installer pnpm globalement
RUN npm install -g pnpm

# Définir le repertoire de travail
WORKDIR /app

# Copier les fichiers de définition de dépendances pour profiter du cache Docker
# (package.json et pnpm-lock.yaml)
COPY package.json pnpm-lock.yaml ./

# Installer les dépendances (développement et production)
# pnpm install est plus rapide que npm/yarn
RUN pnpm install

# Copier le reste des fichiers sources du backend
COPY . .

# Exécuter la commande de compilation de NestJS
# Le résultat de cette compilation (le dossier "dist") est critique
RUN pnpm run build

# ----------------------------------------------------------------------
# STAGE 2 : PRODUCTION (Environnement d'exécution)
# Utilise une image alpine minimale pour l'exécution
# Ceci réduit la taille de l'image finale et les risques de sécurité
# ----------------------------------------------------------------------
FROM node:lts-alpine AS production

# Installer pnpm globalement dans l'image de production pour le démarrage
# C'est nécessaire car l'image node:lts-alpine ne l'inclut pas
RUN npm install -g pnpm

# Définir le mode d'environnement
ENV NODE_ENV production
# Définir le port par défaut (si non spécifié dans les variables d'environnement)
ENV PORT 3005

# Définir le répertoire de travail
WORKDIR /app

# Copier uniquement les fichiers de définition de dépendances nécessaires
COPY package.json pnpm-lock.yaml ./

# Installer SEULEMENT les dépendances de production
# L'utilisation de pnpm garantit l'efficacité du système de liens symboliques
RUN pnpm install --prod --frozen-lockfile

# Copier le résultat de la compilation du Stage 1 (le dossier 'dist')
# C'est la seule partie du code source que nous prenons de l'étape de construction
COPY --from=builder /app/dist ./dist

# Copier les ressources statiques ou fichiers qui pourraient être nécessaires
# Exemple: si vous avez un dossier 'public' ou 'assets'
# COPY --from=builder /app/public ./public

# Exposer le port sur lequel NestJS écoute
EXPOSE 3005

# Commande de démarrage de l'application
# Utilise le fichier main.js compilé dans le dossier dist
CMD [ "pnpm", "start:prod" ]