import type { Account } from '../../../domain/accounts/Account.js';
import type { AccountDTO } from '../dto/AccountDTO.js';

export class AccountMapper {
  static toDTO(entity: Account): AccountDTO {
    const p = entity.toPrimitives();
    return {
      id: p.id,
      customerId: p.customerId,
      balance: p.balance,
      status: p.status,
      openedAt: p.openedAt.toISOString(),
    };
  }
}