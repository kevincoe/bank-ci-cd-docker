import type { AccountRepository } from '../../../domain/accounts/AccountRepository.js';
import { NotFoundError, type DomainError } from '../../../shared/errors/DomainError.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';
import { AccountMapper } from '../mappers/AccountMapper.js';
import type { AccountDTO } from '../dto/AccountDTO.js';

export class GetAccount {
  constructor(private readonly accountRepo: AccountRepository) {}

  async execute(id: string): Promise<Result<AccountDTO, DomainError>> {
    const entity = await this.accountRepo.findById(id);
    if (!entity) return err(new NotFoundError('Account not found'));
    return ok(AccountMapper.toDTO(entity));
  }
}