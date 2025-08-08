import { NotFoundError } from '../../../shared/errors/DomainError.js';
import { err, ok } from '../../../shared/result/Result.js';
export class DeleteAccount {
    accountRepo;
    constructor(accountRepo) {
        this.accountRepo = accountRepo;
    }
    async execute(id) {
        const existing = await this.accountRepo.findById(id);
        if (!existing)
            return err(new NotFoundError('Account not found'));
        await this.accountRepo.delete(id);
        return ok(void 0);
    }
}
