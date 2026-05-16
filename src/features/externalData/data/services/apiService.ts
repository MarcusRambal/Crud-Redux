// src/features/ExternalData/data/services/ApiService.ts

export class ApiService {
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com';

  async getExternalUsers() {
    try {
      const response = await fetch(`${this.baseUrl}/users`);
      if (!response.ok) throw new Error('Error en la red');
      return await response.json();
    } catch (error) {
      console.error("ApiService Error:", error);
      throw error;
    }
  }
}