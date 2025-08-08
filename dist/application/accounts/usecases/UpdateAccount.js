import { NotFoundError } from '../../../shared/errors/DomainError.js';
import { err, ok } from '../../../shared/result/Result.js';
export class UpdateAccount {
    accountRepo;
    constructor(accountRepo) {
        this.accountRepo = accountRepo;
    }
    async execute(input) {
        const acc = await this.accountRepo.findById(input.id);
        if (!acc)
            return err(new NotFoundError('Account not found'));
        if (typeof input.balance === 'number') {
            const r = acc.setBalance(input.balance);
            if (!r.ok)
                return err(r.error);
        }
        if (input.status) {
            const r2 = acc.updateStatus(input.status);
            if (!r2.ok)
                return err(r2.error);
        }
        await this.accountRepo.update(acc);
        return ok(void 0);
    }
}
