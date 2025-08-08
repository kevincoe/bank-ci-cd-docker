import type { Account } from './Account.js';

export interface AccountRepository {
  save(account: Account): Promise<void>;
  findById(id: string): Promise<Account | null>;
  findAll(): Promise<Account[]>;
  update(account: Account): Promise<void>;
  delete(id: string): Promise<void>;
}