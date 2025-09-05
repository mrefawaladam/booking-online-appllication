import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provider } from '../../domain/entities/provider.entity';
import { ProviderRepositoryPort } from '../../domain/ports/provider.repository.port';
import { BaseRepository } from './base.repository';

@Injectable()
export class ProviderRepository
  extends BaseRepository<Provider>
  implements ProviderRepositoryPort
{
  constructor(
    @InjectRepository(Provider)
    private readonly providerRepository: Repository<Provider>,
  ) {
    super(providerRepository);
  }

  async findByUserId(userId: number): Promise<Provider[]> {
    return await this.providerRepository.find({ where: { user_id: userId } });
  }

  async findByCategoryId(categoryId: number): Promise<Provider[]> {
    return await this.providerRepository.find({
      where: { category_id: categoryId },
    });
  }

  async findActiveProviders(): Promise<Provider[]> {
    return await this.providerRepository.find({ where: { is_active: true } });
  }
}
