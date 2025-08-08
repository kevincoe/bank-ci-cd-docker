import type { CustomerRepository } from '../../../domain/customers/CustomerRepository.js';
import type { Customer } from '../../../domain/customers/Customer.js';

export class InMemoryCustomerRepository implements CustomerRepository {
  private readonly store = new Map<string, Customer>();

  async save(customer: Customer): Promise<void> {
    this.store.set(customer.id, customer);
  }

  async findById(id: string): Promise<Customer | null> {
    return this.store.get(id) ?? null;
  }

  async findAll(): Promise<Customer[]> {
    return Array.from(this.store.values());
  }

  async update(customer: Customer): Promise<void> {
    this.store.set(customer.id, customer);
  }

  async delete(id: string): Promise<void> {
    this.store.delete(id);
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const all = await this.findAll();
    return all.find(c => c.email.toLowerCase() === email.toLowerCase()) ?? null;
  }
}