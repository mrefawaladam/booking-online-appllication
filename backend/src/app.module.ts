import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Domain Entities
import {
  User,
  Category,
  Provider,
  Service,
  Resource,
  ResourceAvailability,
  Booking,
  Payment,
  Review,
} from './domain/entities';

// Application Layer
import { CreateUserUseCase } from './application/use-cases/user/create-user.use-case';
import { CreateBookingUseCase } from './application/use-cases/booking/create-booking.use-case';

// Infrastructure Layer
import { UserRepository } from './infrastructure/repositories/user.repository';
import { BookingRepository } from './infrastructure/repositories/booking.repository';
import { ProviderRepository } from './infrastructure/repositories/provider.repository';

// Interface Layer
import { UserController } from './interfaces/controllers/user.controller';
import { BookingController } from './interfaces/controllers/booking.controller';

// Auth Module
import { AuthModule } from './auth/auth.module';

// Domain Services
import { BookingDomainService } from './domain/services/booking-domain.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AuthModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [
          User,
          Category,
          Provider,
          Service,
          Resource,
          ResourceAvailability,
          Booking,
          Payment,
          Review,
        ],
        migrations: ['dist/migrations/*.js'],
        migrationsRun: false,
        synchronize: false, // Always use migrations
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    // Add TypeORM feature modules for repositories
    TypeOrmModule.forFeature([
      User,
      Category,
      Provider,
      Service,
      Resource,
      ResourceAvailability,
      Booking,
      Payment,
      Review,
    ]),
  ],
  controllers: [AppController, UserController, BookingController],
  providers: [
    AppService,

    // Use Cases
    CreateUserUseCase,
    CreateBookingUseCase,

    // Domain Services
    BookingDomainService,

    // Repository Implementations
    UserRepository,
    BookingRepository,
    ProviderRepository,

    // Provider bindings for dependency injection
    {
      provide: 'UserRepositoryPort',
      useClass: UserRepository,
    },
    {
      provide: 'BookingRepositoryPort',
      useClass: BookingRepository,
    },
    {
      provide: 'ProviderRepositoryPort',
      useClass: ProviderRepository,
    },
  ],
})
export class AppModule {}
