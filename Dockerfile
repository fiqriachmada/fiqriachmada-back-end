FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=9001
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
USER node
EXPOSE 9001
CMD ["node", "bin/www"]
