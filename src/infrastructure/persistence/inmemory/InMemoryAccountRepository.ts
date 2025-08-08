import type { AccountRepository } from '../../../domain/accounts/AccountRepository.js';
import type { Account } from '../../../domain/accounts/Account.js';

export class InMemoryAccountRepository implements AccountRepository {
  private readonly store = new Map<string, Account>();

  async save(account: Account): Promise<void> {
    this.store.set(account.id, account);
  }

  async findById(id: string): Promise<Account | null> {
    return this.store.get(id) ?? null;
  }

  async findAll(): Promise<Account[]> {
    return Array.from(this.store.values());
  }

  async update(account: Account): Promise<void> {
    this.store.set(account.id, account);
  }

  async delete(id: string): Promise<void> {
    this.store.delete(id);
  }
}