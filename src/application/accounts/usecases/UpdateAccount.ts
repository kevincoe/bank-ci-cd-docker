import type { AccountRepository } from '../../../domain/accounts/AccountRepository.js';
import { NotFoundError, type DomainError } from '../../../shared/errors/DomainError.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';

export interface UpdateAccountInput {
  id: string;
  balance?: number;
  status?: 'active' | 'closed';
}

export class UpdateAccount {
  constructor(private readonly accountRepo: AccountRepository) {}

  async execute(input: UpdateAccountInput): Promise<Result<void, DomainError>> {
    const acc = await this.accountRepo.findById(input.id);
    if (!acc) return err(new NotFoundError('Account not found'));

    if (typeof input.balance === 'number') {
      const r = acc.setBalance(input.balance);
      if (!r.ok) return err(r.error);
    }
    if (input.status) {
      const r2 = acc.updateStatus(input.status);
      if (!r2.ok) return err(r2.error);
    }
    await this.accountRepo.update(acc);
    return ok(void 0);
  }
}