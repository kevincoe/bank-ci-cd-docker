import type { AccountRepository } from '../../../domain/accounts/AccountRepository.js';
import { NotFoundError, type DomainError } from '../../../shared/errors/DomainError.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';

export class DeleteAccount {
  constructor(private readonly accountRepo: AccountRepository) {}

  async execute(id: string): Promise<Result<void, DomainError>> {
    const existing = await this.accountRepo.findById(id);
    if (!existing) return err(new NotFoundError('Account not found'));
    await this.accountRepo.delete(id);
    return ok(void 0);
  }
}