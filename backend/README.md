# Booking Online Backend

Backend API untuk sistem booking online menggunakan NestJS dengan Hexagonal Architecture.

## 🏗️ Architecture

Proyek ini menggunakan **Hexagonal Architecture** (Ports and Adapters) untuk memisahkan business logic dari infrastruktur dan interface.

### Tech Stack
- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Architecture**: Hexagonal Architecture
- **Validation**: class-validator
- **Package Manager**: pnpm

## 📁 Project Structure

```
src/
├── domain/                    # Domain Layer (Core Business Logic)
│   ├── entities/             # Domain Entities
│   ├── value-objects/        # Value Objects
│   ├── services/             # Domain Services
│   └── ports/                # Repository Interfaces (Ports)
├── application/              # Application Layer (Use Cases)
│   └── use-cases/           # Application Use Cases
├── infrastructure/           # Infrastructure Layer (Adapters)
│   └── repositories/        # Repository Implementations
└── interfaces/              # Interface Layer (Controllers & DTOs)
    ├── controllers/         # REST Controllers
    └── dto/                 # Data Transfer Objects
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL
- pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env

# Update .env with your database configuration
```

### Environment Variables

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=booking_online

# Application Configuration
PORT=3000
NODE_ENV=development
```

### Database Setup

```bash
# Create database
createdb booking_online

# Run migrations
pnpm migration:run
```

## 🛠️ Development

```bash
# Start development server
pnpm start:dev

# Build project
pnpm build

# Run tests
pnpm test

# Run e2e tests
pnpm test:e2e
```

## 📊 Database Migrations

```bash
# Generate migration
pnpm migration:generate src/migrations/MigrationName

# Run migrations
pnpm migration:run

# Revert migration
pnpm migration:revert
```

## 🏛️ Hexagonal Architecture

Proyek ini mengimplementasikan Hexagonal Architecture dengan:

- **Domain Layer**: Core business logic, entities, value objects
- **Application Layer**: Use cases dan application services
- **Infrastructure Layer**: Repository implementations dan external adapters
- **Interface Layer**: Controllers, DTOs, dan API endpoints

Lihat [HEXAGONAL_ARCHITECTURE.md](./HEXAGONAL_ARCHITECTURE.md) untuk detail lebih lanjut.

## 📋 API Endpoints

### Users
- `POST /users` - Create user
- `GET /users/:id` - Get user by ID
- `GET /users` - Get all users

### Bookings
- `POST /bookings` - Create booking
- `GET /bookings/:id` - Get booking by ID
- `GET /bookings/user/:userId` - Get user bookings

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Test coverage
pnpm test:cov
```

## 📝 License

This project is licensed under the MIT License.