import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Provider } from './provider.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  // Relations
  @OneToMany(() => Provider, (provider) => provider.category)
  providers: Provider[];
}
