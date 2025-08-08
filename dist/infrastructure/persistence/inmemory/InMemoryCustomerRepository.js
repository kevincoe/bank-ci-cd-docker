export class InMemoryCustomerRepository {
    store = new Map();
    async save(customer) {
        this.store.set(customer.id, customer);
    }
    async findById(id) {
        return this.store.get(id) ?? null;
    }
    async findAll() {
        return Array.from(this.store.values());
    }
    async update(customer) {
        this.store.set(customer.id, customer);
    }
    async delete(id) {
        this.store.delete(id);
    }
    async findByEmail(email) {
        const all = await this.findAll();
        return all.find(c => c.email.toLowerCase() === email.toLowerCase()) ?? null;
    }
}
