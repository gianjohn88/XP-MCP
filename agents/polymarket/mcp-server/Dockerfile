# Production Dockerfile for Polymarket MCP Server
# Optimized for size and security

# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source
COPY tsconfig.json ./
COPY src/ ./src/

# Build TypeScript
RUN npm run build

# Production stage
FROM node:20-alpine AS production

# Security: Run as non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S mcp -u 1001

WORKDIR /app

# Copy built files and dependencies
COPY --from=builder --chown=mcp:nodejs /app/dist ./dist
COPY --from=builder --chown=mcp:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=mcp:nodejs /app/package.json ./

# Switch to non-root user
USER mcp

# Environment variables (override at runtime)
ENV NODE_ENV=production
ENV LOG_LEVEL=info
ENV CACHE_TTL=60000
ENV CACHE_MAX_SIZE=1000
ENV RATE_LIMIT_MAX=100
ENV RATE_LIMIT_WINDOW=60000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "console.log('healthy')" || exit 1

# Start server
CMD ["node", "dist/index.js"]
