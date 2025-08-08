import { AccountMapper } from '../mappers/AccountMapper.js';
export class ListAccounts {
    accountRepo;
    constructor(accountRepo) {
        this.accountRepo = accountRepo;
    }
    async execute() {
        const all = await this.accountRepo.findAll();
        return all.map(AccountMapper.toDTO);
    }
}
