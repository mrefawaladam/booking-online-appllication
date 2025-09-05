# Migration Guide - TypeORM (Seperti Laravel)

## 🚀 **Setup Migration Otomatis**

Migration sudah dikonfigurasi untuk generate otomatis seperti Laravel. Berikut cara penggunaannya:

## 📋 **Migration Commands**

### **Generate Migration (Otomatis)**
```bash
# Generate migration berdasarkan perubahan entities
pnpm migrate:generate src/migrations/MigrationName

# Contoh:
pnpm migrate:generate src/migrations/AddUserAvatar
pnpm migrate:generate src/migrations/UpdateBookingStatus
```

### **Run Migration**
```bash
# Jalankan semua migration yang belum dijalankan
pnpm migrate:run
```

### **Revert Migration**
```bash
# Rollback migration terakhir
pnpm migrate:revert
```

### **Create Empty Migration**
```bash
# Buat migration kosong (untuk custom SQL)
pnpm migrate:create src/migrations/CustomMigration
```

### **Show Migration Status**
```bash
# Lihat status migration
pnpm migrate:show
```

## 🔧 **Workflow Development**

### **1. Buat/Update Entity**
```typescript
// src/domain/entities/user.entity.ts
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  // Tambah field baru
  @Column({ type: 'varchar', length: 255, nullable: true })
  avatar: string; // ← Field baru
}
```

### **2. Generate Migration**
```bash
pnpm migration:generate src/migrations/AddUserAvatar
```

### **3. Review Migration**
```typescript
// File yang di-generate otomatis
export class AddUserAvatar1756946087518 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "avatar" character varying(255)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "avatar"`);
    }
}
```

### **4. Run Migration**
```bash
pnpm migration:run
```

## ⚙️ **Konfigurasi**

### **Environment Variables**
```env
# .env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=booking_online
NODE_ENV=development
```

### **TypeORM Config**
```typescript
// typeorm.config.ts
export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'booking_online',
  entities: Object.values(entities).filter(entity => typeof entity === 'function'),
  migrations: ['src/migrations/*.ts'],
  synchronize: false, // ← Selalu false untuk production
  logging: process.env.NODE_ENV === 'development',
});
```

## 🎯 **Best Practices**

### **1. Selalu Gunakan Migration**
- Jangan gunakan `synchronize: true` di production
- Selalu generate migration untuk perubahan schema

### **2. Naming Convention**
```bash
# Format: {Action}{Table/Feature}
pnpm migration:generate src/migrations/AddUserAvatar
pnpm migration:generate src/migrations/UpdateBookingStatus
pnpm migration:generate src/migrations/CreatePaymentTable
```

### **3. Review Migration**
- Selalu review migration yang di-generate
- Test migration di development environment
- Backup database sebelum run migration di production

### **4. Migration Order**
- Migration dijalankan berdasarkan timestamp
- Jangan edit migration yang sudah dijalankan
- Buat migration baru untuk perubahan

## 🔄 **Development Workflow**

```bash
# 1. Update entity
# Edit src/domain/entities/*.entity.ts

# 2. Generate migration
pnpm migration:generate src/migrations/YourMigrationName

# 3. Review generated migration
# Check src/migrations/*.ts

# 4. Run migration
pnpm migration:run

# 5. Test application
pnpm start:dev
```

## 🚨 **Troubleshooting**

### **Migration Error**
```bash
# Jika migration gagal, rollback
pnpm migration:revert

# Fix issue dan generate ulang
pnpm migration:generate src/migrations/FixMigration
```

### **Database Schema Mismatch**
```bash
# Reset database (HATI-HATI!)
# 1. Backup data
# 2. Drop database
# 3. Create fresh database
# 4. Run all migrations
pnpm migration:run
```

## 📊 **Migration Status**

```bash
# Check migration status (akan ditambahkan)
pnpm typeorm migration:show -d typeorm.config.ts
```

## 🎉 **Keuntungan Migration Otomatis**

1. **Konsisten**: Schema selalu sesuai dengan entities
2. **Version Control**: Perubahan schema ter-track di Git
3. **Rollback**: Bisa rollback perubahan jika ada masalah
4. **Team Work**: Tim bisa sync schema dengan mudah
5. **Production Ready**: Aman untuk deployment

---

**Migration sudah siap digunakan!** 🚀
