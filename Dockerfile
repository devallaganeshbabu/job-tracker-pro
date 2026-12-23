FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts || npm install --omit=dev --ignore-scripts
COPY src ./src
COPY public ./public
RUN addgroup -S nodejs && adduser -S app -G nodejs
USER app
EXPOSE 4000
ENV PORT=4000 NODE_ENV=production
HEALTHCHECK CMD wget -qO- http://127.0.0.1:4000/api/health || exit 1
CMD ["node","src/server.js"]
