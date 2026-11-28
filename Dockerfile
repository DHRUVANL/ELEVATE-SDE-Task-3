# ==========================================
# CredVault Full Stack - Production Dockerfile
# ELEVATE SDE Internship Task 4
# ==========================================

# Stage 1: Build Frontend Assets
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Stage 2: Build Backend Native Dependencies (better-sqlite3)
FROM node:20-alpine AS backend-builder
WORKDIR /app/backend
RUN apk add --no-cache python3 make g++
COPY backend/package*.json ./
RUN npm ci --omit=dev

# Stage 3: Production Runtime
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    PORT=5000 \
    DATABASE_PATH=/app/data/credvault.db

# Create non-root user and persistent storage directory
RUN mkdir -p /app/data /app/frontend/dist && \
    addgroup -S appgroup && adduser -S appuser -G appgroup && \
    chown -R appuser:appgroup /app

# Copy production backend and frontend dist
COPY --from=backend-builder --chown=appuser:appgroup /app/backend/node_modules ./backend/node_modules
COPY --from=backend-builder --chown=appuser:appgroup /app/backend/package.json ./backend/package.json
COPY --from=backend-builder --chown=appuser:appgroup /app/backend/package-lock.json ./backend/package-lock.json
COPY --chown=appuser:appgroup backend/src ./backend/src
COPY --from=frontend-builder --chown=appuser:appgroup /app/frontend/dist ./frontend/dist
COPY --chown=appuser:appgroup package.json ./

USER appuser

EXPOSE 5000

VOLUME ["/app/data"]

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5000/api/health || exit 1

WORKDIR /app/backend
CMD ["node", "src/server.js"]
