import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
    // Fallback for hosts where DATABASE_URL isn't set (e.g. Vercel preview):
    // resolve the bundled SQLite file relative to prisma/schema.prisma.
    datasourceUrl: process.env.DATABASE_URL || 'file:../db/custom.db',
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db