FROM node:20-bookworm-slim

LABEL description="Backend-tjänst: Node.js + npm, ansluter till MongoDB"

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["npm", "start"]