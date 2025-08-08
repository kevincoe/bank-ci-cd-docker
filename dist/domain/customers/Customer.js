import { ValidationError } from '../../shared/errors/DomainError.js';
import { err, ok } from '../../shared/result/Result.js';
function isEmail(email) {
    // Simple email validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
export class Customer {
    props;
    constructor(props) {
        this.props = { ...props };
    }
    static create(params) {
        const { id, name, email } = params;
        if (!id)
            return err(new ValidationError('Customer id is required'));
        if (!name || name.trim().length < 2)
            return err(new ValidationError('Name must be at least 2 characters'));
        if (!email || !isEmail(email))
            return err(new ValidationError('Invalid email'));
        return ok(new Customer({ id, name: name.trim(), email: email.toLowerCase(), createdAt: new Date() }));
    }
    get id() { return this.props.id; }
    get name() { return this.props.name; }
    get email() { return this.props.email; }
    get createdAt() { return this.props.createdAt; }
    updateName(name) {
        if (!name || name.trim().length < 2)
            return err(new ValidationError('Name must be at least 2 characters'));
        this.props.name = name.trim();
        return ok(void 0);
    }
    updateEmail(email) {
        if (!email || !isEmail(email))
            return err(new ValidationError('Invalid email'));
        this.props.email = email.toLowerCase();
        return ok(void 0);
    }
    toPrimitives() {
        return { ...this.props };
    }
    static fromPrimitives(props) {
        return new Customer({ ...props });
    }
}
