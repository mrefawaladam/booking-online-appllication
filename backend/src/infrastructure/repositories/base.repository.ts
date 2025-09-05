import { Repository, ObjectLiteral, FindOptionsWhere } from 'typeorm';

export abstract class BaseRepository<T extends ObjectLiteral> {
  constructor(protected readonly repository: Repository<T>) {}

  async findById(id: number): Promise<T | null> {
    return await this.repository.findOne({
      where: { id } as unknown as FindOptionsWhere<T>,
    });
  }

  async save(entity: T): Promise<T> {
    return await this.repository.save(entity);
  }

  async update(id: number, partialEntity: Partial<T>): Promise<T> {
    await this.repository.update(id, partialEntity);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Entity with id ${id} not found`);
    }
    return updated;
  }

  async delete(id: number): Promise<void> {
    const result = await this.repository.delete(id);
    if (result.affected === 0) {
      throw new Error(`Entity with id ${id} not found`);
    }
  }

  async findAll(): Promise<T[]> {
    return await this.repository.find();
  }
}
