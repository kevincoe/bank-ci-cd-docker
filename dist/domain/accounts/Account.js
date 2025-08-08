import { ValidationError } from '../../shared/errors/DomainError.js';
import { err, ok } from '../../shared/result/Result.js';
export class Account {
    props;
    constructor(props) {
        this.props = { ...props };
    }
    static create(params) {
        const { id, customerId, initialBalance = 0 } = params;
        if (!id)
            return err(new ValidationError('Account id is required'));
        if (!customerId)
            return err(new ValidationError('customerId is required'));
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
    updateStatus(status) {
        if (status !== 'active' && status !== 'closed') {
            return err(new ValidationError('Invalid status'));
        }
        this.props.status = status;
        return ok(void 0);
    }
    setBalance(balance) {
        if (!Number.isFinite(balance) || balance < 0) {
            return err(new ValidationError('balance must be a non-negative number'));
        }
        this.props.balance = balance;
        return ok(void 0);
    }
    toPrimitives() {
        return { ...this.props };
    }
    static fromPrimitives(props) {
        return new Account({ ...props });
    }
}
