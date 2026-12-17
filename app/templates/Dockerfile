<% if (ts) { %>FROM node:24-alpine AS build
WORKDIR /usr/src/app
COPY package.json ./
<% if (yarn) { %>COPY yarn.lock ./
RUN yarn install --frozen-lockfile
<% } else { %>COPY package-lock.json ./
RUN npm ci
<% } %>COPY tsconfig*.json ./
COPY server ./server
RUN npm run build

<% } %>FROM node:24-alpine
WORKDIR /usr/src/app
COPY package.json ./
<% if (yarn) { %>COPY yarn.lock ./
RUN yarn install --frozen-lockfile --production
<% } else { %>COPY package-lock.json ./
RUN npm ci --omit=dev
<% } %><% if (ts) { %>COPY --from=build /usr/src/app/dist ./dist
<% } else { %>COPY server ./server
<% } %>COPY public ./public
USER node
EXPOSE 3000
CMD ["node", "<%= ts ? 'dist' : 'server' %>/index.js"]
