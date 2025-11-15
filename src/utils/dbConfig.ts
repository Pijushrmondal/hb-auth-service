import dotenv from 'dotenv';

// Load environment variables if not already loaded
dotenv.config();

/**
 * Constructs DATABASE_URL from individual DB_* environment variables
 * Falls back to DATABASE_URL if it's already set
 */
export const getDatabaseUrl = (): string => {
  // If DATABASE_URL is already set, use it
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  // Otherwise, construct from individual variables
  const host = process.env.DB_HOST;
  const port = process.env.DB_PORT || '5432';
  const username = process.env.DB_USERNAME;
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_DATABASE;
  const schema = 'public';

  if (!host || !username || !database) {
    throw new Error(
      'Missing required database configuration. Please set either DATABASE_URL or DB_HOST, DB_USERNAME, and DB_DATABASE environment variables.',
    );
  }

  // Construct PostgreSQL connection URL
  // Format: postgresql://username:password@host:port/database?schema=public
  const databaseUrl = `postgresql://${username}:${password}@${host}:${port}/${database}?schema=${schema}`;

  // Set it in process.env for Prisma to use
  process.env.DATABASE_URL = databaseUrl;

  return databaseUrl;
};

