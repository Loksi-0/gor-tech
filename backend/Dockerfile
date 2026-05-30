FROM node:20-alpine AS builder

WORKDIR /gortechApp
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build



FROM node:20-alpine AS runner
WORKDIR /gortechApp

RUN apk add --no-cache ffmpeg vips-dev

COPY --from=builder /gortechApp/dist ./dist
COPY --from=builder /gortechApp/package*.json ./
COPY --from=builder /gortechApp/node_modules ./node_modules
COPY --from=builder /gortechApp/uploads ./uploads

EXPOSE 5000
CMD ["node", "dist/src/index.js"]