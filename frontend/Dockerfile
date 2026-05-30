FROM node:20-alpine AS deps

WORKDIR /gortechApp
COPY package*.json ./
RUN npm install



FROM node:20-alpine AS builder

WORKDIR /gortechApp
COPY --from=deps /gortechApp/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1
RUN npm run build



FROM node:20-alpine AS runner
WORKDIR /gortechApp

ENV NEXT_TELEMETRY_DISABLED 1

COPY --from=builder /gortechApp/public ./public
COPY --from=builder --chown=nextjs:nodejs /gortechApp/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /gortechApp/.next/static ./.next/static

EXPOSE 80
ENV PORT 80

CMD ["node", "server.js"]