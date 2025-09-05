# Hexagonal Architecture Diagram

## Struktur Layer

```
┌─────────────────────────────────────────────────────────────┐
│                    INTERFACE LAYER                          │
│  ┌─────────────────┐  ┌─────────────────┐                  │
│  │   Controllers   │  │      DTOs       │                  │
│  │                 │  │                 │                  │
│  │ • UserController│  │ • CreateUserDto │                  │
│  │ • BookingCtrl   │  │ • CreateBookDto │                  │
│  └─────────────────┘  └─────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                  APPLICATION LAYER                          │
│  ┌─────────────────┐  ┌─────────────────┐                  │
│  │   Use Cases     │  │   Services      │                  │
│  │                 │  │                 │                  │
│  │ • CreateUser    │  │ • UserService   │                  │
│  │ • CreateBooking │  │ • BookingSvc    │                  │
│  └─────────────────┘  └─────────────────┘                  │
└─────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                     DOMAIN LAYER                            │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────┐│
│  │  Entities   │ │Value Objects│ │  Services   │ │  Ports  ││
│  │             │ │             │ │             │ │         ││
│  │ • User      │ │ • Email     │ │ • Booking   │ │ • User  ││
│  │ • Booking   │ │ • Money     │ │   Domain    │ │   Repo  ││
│  │ • Provider  │ │ • Phone     │ │   Service   │ │ • Book  ││
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────┘│
└─────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                 INFRASTRUCTURE LAYER                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │Repositories │ │  Adapters   │ │  Services   │           │
│  │             │ │             │ │             │           │
│  │ • UserRepo  │ │ • EmailSvc  │ │ • Database  │           │
│  │ • BookRepo  │ │ • Payment   │ │   Service   │           │
│  │ • ProvRepo  │ │   Gateway   │ │             │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

```
Request → Controller → Use Case → Domain Service → Repository → Database
   ↑                                                              │
   └────────────── Response ← DTO ← Entity ← Domain Object ←─────┘
```

## Dependency Direction

- **Domain Layer**: Tidak depend pada layer lain (Core)
- **Application Layer**: Depend pada Domain Layer
- **Infrastructure Layer**: Depend pada Domain Layer (implement ports)
- **Interface Layer**: Depend pada Application Layer

## Key Principles

1. **Dependency Inversion**: Core tidak depend pada external concerns
2. **Separation of Concerns**: Setiap layer punya tanggung jawab yang jelas
3. **Ports & Adapters**: Interface didefinisikan di domain, diimplement di infrastructure
4. **Testability**: Easy to mock dependencies
