import { defineConfig } from "prisma/config";

// Construct DATABASE_URL from individual DB_* variables if DATABASE_URL is not set
const getDatabaseUrl = (): string => {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const host = process.env.DB_HOST;
  const port = process.env.DB_PORT || '5432';
  const username = process.env.DB_USERNAME;
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_DATABASE;

  if (!host || !username || !database) {
    // Return a dummy URL for generation (will fail on actual connection)
    return "postgresql://dummy:dummy@localhost:5432/dummy?schema=public";
  }

  return `postgresql://${username}:${password}@${host}:${port}/${database}?schema=public`;
};

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: getDatabaseUrl(),
  },
});
