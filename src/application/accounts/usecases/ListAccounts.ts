import type { AccountRepository } from '../../../domain/accounts/AccountRepository.js';
import { AccountMapper } from '../mappers/AccountMapper.js';
import type { AccountDTO } from '../dto/AccountDTO.js';

export class ListAccounts {
  constructor(private readonly accountRepo: AccountRepository) {}

  async execute(): Promise<AccountDTO[]> {
    const all = await this.accountRepo.findAll();
    return all.map(AccountMapper.toDTO);
  }
}