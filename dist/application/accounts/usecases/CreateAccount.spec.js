import { describe, it, expect } from 'vitest';
import { InMemoryAccountRepository } from '../../../infrastructure/persistence/inmemory/InMemoryAccountRepository.js';
import { InMemoryCustomerRepository } from '../../../infrastructure/persistence/inmemory/InMemoryCustomerRepository.js';
import { CreateAccount } from './CreateAccount.js';
import { Customer } from '../../../domain/customers/Customer.js';
import { unwrap } from '../../../shared/result/Result.js';
describe('CreateAccount', () => {
    it('fails when customer does not exist', async () => {
        const accRepo = new InMemoryAccountRepository();
        const custRepo = new InMemoryCustomerRepository();
        const usecase = new CreateAccount(accRepo, custRepo);
        const result = await usecase.execute({ customerId: 'missing', initialBalance: 100 });
        expect(result.ok).toBe(false);
    });
    it('creates account when customer exists', async () => {
        const accRepo = new InMemoryAccountRepository();
        const custRepo = new InMemoryCustomerRepository();
        const usecase = new CreateAccount(accRepo, custRepo);
        const maybe = Customer.create({ id: 'c1', name: 'Alice', email: 'alice@example.com' });
        if (!maybe.ok)
            throw maybe.error;
        await custRepo.save(maybe.value);
        const result = await usecase.execute({ customerId: 'c1', initialBalance: 250 });
        const data = unwrap(result);
        expect(data.id).toBeTypeOf('string');
    });
});
