import { NotFoundError } from '../../../shared/errors/DomainError.js';
import { err, ok } from '../../../shared/result/Result.js';
import { AccountMapper } from '../mappers/AccountMapper.js';
export class GetAccount {
    accountRepo;
    constructor(accountRepo) {
        this.accountRepo = accountRepo;
    }
    async execute(id) {
        const entity = await this.accountRepo.findById(id);
        if (!entity)
            return err(new NotFoundError('Account not found'));
        return ok(AccountMapper.toDTO(entity));
    }
}
