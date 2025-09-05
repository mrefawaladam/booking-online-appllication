# Hexagonal Architecture Implementation

Proyek ini menggunakan **Hexagonal Architecture** (Ports and Adapters) untuk memisahkan business logic dari infrastruktur dan interface.

## Struktur Direktori

```
src/
├── domain/                    # Domain Layer (Core Business Logic)
│   ├── entities/             # Domain Entities
│   ├── value-objects/        # Value Objects
│   ├── services/             # Domain Services
│   └── ports/                # Repository Interfaces (Ports)
├── application/              # Application Layer (Use Cases)
│   ├── use-cases/           # Application Use Cases
│   └── services/            # Application Services
├── infrastructure/           # Infrastructure Layer (Adapters)
│   ├── repositories/        # Repository Implementations
│   ├── adapters/            # External Service Adapters
│   └── services/            # Infrastructure Services
└── interfaces/              # Interface Layer (Controllers & DTOs)
    ├── controllers/         # REST Controllers
    └── dto/                 # Data Transfer Objects
```

## Layer Responsibilities

### 1. Domain Layer (`src/domain/`)
- **Entities**: Core business objects dengan business rules
- **Value Objects**: Immutable objects yang merepresentasikan konsep domain
- **Services**: Business logic yang tidak cocok di entity
- **Ports**: Interface untuk repository (dependency inversion)

### 2. Application Layer (`src/application/`)
- **Use Cases**: Orchestrasi business logic untuk specific use case
- **Services**: Application services yang mengkoordinasi domain objects

### 3. Infrastructure Layer (`src/infrastructure/`)
- **Repositories**: Implementasi concrete dari repository ports
- **Adapters**: External service integrations (database, APIs, etc.)

### 4. Interface Layer (`src/interfaces/`)
- **Controllers**: REST API endpoints
- **DTOs**: Data validation dan transformation
- **Mappers**: Convert antara DTOs dan Domain objects

## Key Benefits

1. **Separation of Concerns**: Business logic terpisah dari infrastruktur
2. **Testability**: Easy to mock dependencies
3. **Flexibility**: Easy to change database atau external services
4. **Maintainability**: Clear boundaries dan responsibilities
5. **Dependency Inversion**: Core tidak depend pada external concerns

## Database Migration

### Setup Migration
```bash
# Generate migration
pnpm migration:generate src/migrations/MigrationName

# Run migration
pnpm migration:run

# Revert migration
pnpm migration:revert
```

### Migration Files
- Location: `src/migrations/`
- Naming: `{timestamp}-{MigrationName}.ts`

## Example Flow

1. **Request** → Controller (Interface Layer)
2. **Controller** → Use Case (Application Layer)
3. **Use Case** → Domain Service (Domain Layer)
4. **Use Case** → Repository Port (Domain Layer)
5. **Repository Port** → Repository Implementation (Infrastructure Layer)
6. **Repository** → Database (External)

## Best Practices

1. **Domain First**: Start dengan domain entities dan business rules
2. **Ports & Adapters**: Define interfaces di domain, implement di infrastructure
3. **Dependency Injection**: Use NestJS DI untuk wiring components
4. **Value Objects**: Use untuk validation dan encapsulation
5. **Use Cases**: Keep thin, delegate to domain services
6. **Error Handling**: Use domain exceptions, not infrastructure errors
