import { CustomerMapper } from '../mappers/CustomerMapper.js';
export class ListCustomers {
    customerRepo;
    constructor(customerRepo) {
        this.customerRepo = customerRepo;
    }
    async execute() {
        const all = await this.customerRepo.findAll();
        return all.map(CustomerMapper.toDTO);
    }
}
