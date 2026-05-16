// src/features/Person/data/repositories/PersonRepository.ts
import { IPersonRepository } from '../../domain/repositories/IPersonRepository';
import { Person } from '../../domain/entities/Person';
import { IPersonSource } from '../dataSources/iPersonSource';

export class PersonRepository implements IPersonRepository {
  private persons: Person[] = []; 

  async getAll(): Promise<Person[]> {
    return [...this.persons];
  }

  async save(person: Person): Promise<void> {
    this.persons.push(person);
  }

  async update(person: Person): Promise<void> {
    const index = this.persons.findIndex(p => p.id === person.id);
    if (index !== -1) {
      this.persons[index] = person;
    }
  }

  async delete(id: string): Promise<void> {
    this.persons = this.persons.filter(p => p.id !== id);
  }
}