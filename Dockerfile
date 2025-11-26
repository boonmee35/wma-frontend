# ---------------------------------------------------
# 1. Install Dependencies (ใช้ node:22-alpine)
# ---------------------------------------------------
FROM node:22-alpine AS deps
# ลง libc6-compat เพื่อกันเหนียวสำหรับ library บางตัวใน alpine
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy แค่ใบสั่งของ เพื่อใช้ Cache
COPY package.json package-lock.json* ./
RUN npm ci

# ---------------------------------------------------
# 2. Build Stage (สร้างของ)
# ---------------------------------------------------
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# [เรื่อง ENV] ถ้าในโค้ดมีการใช้ NEXT_PUBLIC_... (เช่น API URL)
# เราต้องประกาศตรงนี้ด้วย เพื่อให้มันฝังลงไปในโค้ดตอน Build
# 👇 [แก้ตรงนี้ 1] ประกาศรับตัวแปร ARG (Arguments)
ARG NEXT_PUBLIC_API_URL

# 👇 [แก้ตรงนี้ 2] ส่งต่อค่า ARG เข้าไปเป็น ENV เพื่อให้ npm run build มองเห็น
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# เริ่มสร้างของ (มันจะแยกไฟล์ที่จำเป็นไปไว้ใน .next/standalone)
RUN npm run build

# ---------------------------------------------------
# 3. Production Stage (ตัวจริงที่จะเอาไปใช้)
# ---------------------------------------------------
FROM node:22-alpine AS runner
WORKDIR /app

# ตั้งค่า ENV พื้นฐานของระบบ
ENV NODE_ENV=production
# ปิด Next.js Telemetry (ไม่ส่งข้อมูลกลับไปหา Vercel)
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy ไฟล์ที่จำเป็นจาก Stage Builder (เหมือนย้ายบ้าน)
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 4002
ENV PORT=4002
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]