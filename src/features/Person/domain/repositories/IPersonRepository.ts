// src/features/Person/domain/repositories/IPersonRepository.ts
import { Person } from '../entities/Person';

export interface IPersonRepository {
  save(person: Person): Promise<void>;
  getAll(): Promise<Person[]>;
  delete(id: string): Promise<void>;
  update(person: Person): Promise<void>;
}