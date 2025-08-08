export class DomainError extends Error {
    name;
    constructor(message, name) {
        super(message);
        this.name = name;
    }
}
export class NotFoundError extends DomainError {
    constructor(message) {
        super(message, 'NotFoundError');
    }
}
export class ValidationError extends DomainError {
    constructor(message) {
        super(message, 'ValidationError');
    }
}
