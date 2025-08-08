import { describe, it, expect } from 'vitest';
import { InMemoryCustomerRepository } from '../../../infrastructure/persistence/inmemory/InMemoryCustomerRepository.js';
import { CreateCustomer } from './CreateCustomer.js';
import { Customer } from '../../../domain/customers/Customer.js';
import { unwrap } from '../../../shared/result/Result.js';
describe('CreateCustomer', () => {
    it('creates a customer with valid input', async () => {
        const repo = new InMemoryCustomerRepository();
        const usecase = new CreateCustomer(repo);
        const result = await usecase.execute({ name: 'Alice', email: 'alice@example.com' });
        const data = unwrap(result);
        expect(data.id).toBeTypeOf('string');
        const stored = await repo.findById(data.id);
        expect(stored?.email).toBe('alice@example.com');
    });
    it('fails when email already exists', async () => {
        const repo = new InMemoryCustomerRepository();
        const usecase = new CreateCustomer(repo);
        // seed one
        const seeded = Customer.create({ id: 'c1', name: 'Alice', email: 'alice@example.com' });
        if (!seeded.ok)
            throw seeded.error;
        await repo.save(seeded.value);
        const result = await usecase.execute({ name: 'Bob', email: 'alice@example.com' });
        expect(result.ok).toBe(false);
        if (!result.ok)
            expect(result.error.message).toMatch(/Email already in use/i);
    });
});
