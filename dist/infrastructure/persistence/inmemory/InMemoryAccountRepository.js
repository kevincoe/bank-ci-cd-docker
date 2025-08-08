export class InMemoryAccountRepository {
    store = new Map();
    async save(account) {
        this.store.set(account.id, account);
    }
    async findById(id) {
        return this.store.get(id) ?? null;
    }
    async findAll() {
        return Array.from(this.store.values());
    }
    async update(account) {
        this.store.set(account.id, account);
    }
    async delete(id) {
        this.store.delete(id);
    }
}
