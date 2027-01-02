FROM node:24-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci --include=dev --no-audit --no-fund && ./node_modules/.bin/prisma generate
COPY tsconfig*.json nest-cli.json ./
COPY src ./src
RUN npm run build
USER node
CMD ["node", "dist/main.js"]
