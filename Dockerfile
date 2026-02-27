FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* bun.lockb* ./

# Use bun if lockfile exists, otherwise npm
# Note the backslashes (\) for multi-line shell commands
RUN if [ -f bun.lockb ]; then \
        npm install -g bun && bun install; \
    else \
        npm install; \
    fi

COPY . .

# Build the application
RUN if [ -f bun.lockb ]; then bun run build; else npm run build; fi

# Production image
FROM node:20-alpine AS runner

WORKDIR /app

# Install serve to run the built app
RUN npm install -g serve

COPY --from=builder /app/dist ./dist

EXPOSE 5173

# Vite default port is 5173, but we use serve
CMD ["serve", "-s", "dist", "-l", "5173"]