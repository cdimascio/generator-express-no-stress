FROM node:24-alpine
WORKDIR /usr/src/app
COPY package.json ./
<% if (yarn) { %>COPY yarn.lock ./
RUN yarn install --frozen-lockfile --production
<% } else { %>COPY package-lock.json ./
RUN npm ci --omit=dev
<% } %>COPY server ./server
COPY public ./public
USER node
EXPOSE 3000
CMD ["node", "server/index.js"]
