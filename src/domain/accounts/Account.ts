import type { DomainError } from '../../shared/errors/DomainError.js';
import { ValidationError } from '../../shared/errors/DomainError.js';
import type { Result } from '../../shared/result/Result.js';
import { err, ok } from '../../shared/result/Result.js';

export type AccountStatus = 'active' | 'closed';

export interface AccountProps {
  id: string;
  customerId: string;
  balance: number;
  status: AccountStatus;
  openedAt: Date;
}

export class Account {
  private props: AccountProps;

  private constructor(props: AccountProps) {
    this.props = { ...props };
  }

  static create(params: { id: string; customerId: string; initialBalance?: number }): Result<Account, DomainError> {
    const { id, customerId, initialBalance = 0 } = params;
    if (!id) return err(new ValidationError('Account id is required'));
    if (!customerId) return err(new ValidationError('customerId is required'));
    if (!Number.isFinite(initialBalance) || initialBalance < 0) {
      return err(new ValidationError('initialBalance must be a non-negative number'));
    }
    const acc = new Account({
      id,
      customerId,
      balance: initialBalance,
      status: 'active',
      openedAt: new Date(),
    });
    return ok(acc);
  }

  get id() { return this.props.id; }
  get customerId() { return this.props.customerId; }
  get balance() { return this.props.balance; }
  get status() { return this.props.status; }
  get openedAt() { return this.props.openedAt; }

  updateStatus(status: AccountStatus): Result<void, DomainError> {
    if (status !== 'active' && status !== 'closed') {
      return err(new ValidationError('Invalid status'));
    }
    this.props.status = status;
    return ok(void 0);
  }

  setBalance(balance: number): Result<void, DomainError> {
    if (!Number.isFinite(balance) || balance < 0) {
      return err(new ValidationError('balance must be a non-negative number'));
    }
    this.props.balance = balance;
    return ok(void 0);
  }

  toPrimitives(): AccountProps {
    return { ...this.props };
  }

  static fromPrimitives(props: AccountProps): Account {
    return new Account({ ...props });
  }
}