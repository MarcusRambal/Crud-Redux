// src/app/dependencies.ts
import { PersonRepository } from './features/Person/data/repositories/PersonRepository';
import { ApiService } from './features/externalData/data/services/apiService';


const personRepo = new PersonRepository();
const apiService = new ApiService();


export const dependencies = {
  personRepo,
  apiService,
};

export type Dependencies = typeof dependencies;