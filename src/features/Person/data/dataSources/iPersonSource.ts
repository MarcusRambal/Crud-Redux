// src/features/Person/data/dataSources/iPersonSource.ts
import { Person } from '../../domain/entities/Person';

export interface IPersonSource {
  get(): Promise<Person[]>;
  save(person: Person): Promise<void>;
  delete(id: string): Promise<void>;
  update(person: Person): Promise<void>;
}