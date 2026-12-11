FROM node:20-alpine

WORKDIR /app

COPY src/main/resources/frontend/package.json src/main/resources/frontend/package-lock.json ./

RUN npm ci --include=dev

EXPOSE 5173

CMD ["npx", "vite", "--host", "0.0.0.0"]
