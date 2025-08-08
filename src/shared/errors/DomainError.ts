export abstract class DomainError extends Error {
  public readonly name: string;
  constructor(message: string, name: string) {
    super(message);
    this.name = name;
  }
}

export class NotFoundError extends DomainError {
  constructor(message: string) {
    super(message, 'NotFoundError');
  }
}

export class ValidationError extends DomainError {
  constructor(message: string) {
    super(message, 'ValidationError');
  }
}