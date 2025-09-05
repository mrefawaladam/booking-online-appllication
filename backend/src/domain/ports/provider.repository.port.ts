import { Provider } from '../entities/provider.entity';

export interface ProviderRepositoryPort {
  findById(id: number): Promise<Provider | null>;
  save(provider: Provider): Promise<Provider>;
  update(id: number, provider: Partial<Provider>): Promise<Provider>;
  delete(id: number): Promise<void>;
  findByUserId(userId: number): Promise<Provider[]>;
  findByCategoryId(categoryId: number): Promise<Provider[]>;
  findActiveProviders(): Promise<Provider[]>;
}
