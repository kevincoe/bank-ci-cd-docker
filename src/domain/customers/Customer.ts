import type { DomainError } from '../../shared/errors/DomainError.js';
import { ValidationError } from '../../shared/errors/DomainError.js';
import type { Result } from '../../shared/result/Result.js';
import { err, ok } from '../../shared/result/Result.js';

export interface CustomerProps {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

function isEmail(email: string): boolean {
  // Simple email validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export class Customer {
  private props: CustomerProps;

  private constructor(props: CustomerProps) {
    this.props = { ...props };
  }

  static create(params: { id: string; name: string; email: string }): Result<Customer, DomainError> {
    const { id, name, email } = params;
    if (!id) return err(new ValidationError('Customer id is required'));
    if (!name || name.trim().length < 2) return err(new ValidationError('Name must be at least 2 characters'));
    if (!email || !isEmail(email)) return err(new ValidationError('Invalid email'));
    return ok(new Customer({ id, name: name.trim(), email: email.toLowerCase(), createdAt: new Date() }));
  }

  get id() { return this.props.id; }
  get name() { return this.props.name; }
  get email() { return this.props.email; }
  get createdAt() { return this.props.createdAt; }

  updateName(name: string): Result<void, DomainError> {
    if (!name || name.trim().length < 2) return err(new ValidationError('Name must be at least 2 characters'));
    this.props.name = name.trim();
    return ok(void 0);
  }

  updateEmail(email: string): Result<void, DomainError> {
    if (!email || !isEmail(email)) return err(new ValidationError('Invalid email'));
    this.props.email = email.toLowerCase();
    return ok(void 0);
  }

  toPrimitives(): CustomerProps {
    return { ...this.props };
  }

  static fromPrimitives(props: CustomerProps): Customer {
    return new Customer({ ...props });
  }
}