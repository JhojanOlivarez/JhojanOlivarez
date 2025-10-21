# syntax=docker/dockerfile:1.5

FROM node:20-bullseye AS base
WORKDIR /repo
RUN corepack enable && corepack prepare pnpm@10.5.2 --activate

FROM base AS deps
COPY package.json pnpm-workspace.yaml turbo.json ./
COPY apps/web/package.json apps/web/package.json
COPY apps/supabase/package.json apps/supabase/package.json
RUN pnpm install --filter web... --filter supabase... --workspace-root --no-lockfile

FROM base AS dev
WORKDIR /repo
COPY --from=deps /repo/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["pnpm", "--filter", "web", "dev", "--", "--hostname", "0.0.0.0"]
