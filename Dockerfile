FROM node:22-alpine
WORKDIR /app
COPY index.html server.js package.json ./
COPY css ./css
COPY js ./js
ENV PORT=8080
EXPOSE 8080
USER node
CMD ["node", "server.js"]
