import { DataSource } from 'typeorm';
import { ConfigModule } from '@nestjs/config';
import * as entities from './src/domain/entities';

ConfigModule.forRoot({
  envFilePath: '.env',
});

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'booking_online',
  entities: Object.values(entities).filter(entity => typeof entity === 'function'),
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
});
