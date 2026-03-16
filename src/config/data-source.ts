import { DataSource } from 'typeorm';
import { config } from 'dotenv';

config(); // This loads your .env file

export const AppDataSource = new DataSource({
  type: 'postgres', // or 'mysql', 'sqlite', etc.
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: ['dist/**/*.entity.js'], // Use compiled JS files for the CLI
  migrations: ['dist/migrations/*.js'],
  synchronize: false, // Always false when using migrations
});
