import type { Customer } from '../../../domain/customers/Customer.js';
import type { CustomerDTO } from '../dto/CustomerDTO.js';

export class CustomerMapper {
  static toDTO(entity: Customer): CustomerDTO {
    const p = entity.toPrimitives();
    return {
      id: p.id,
      name: p.name,
      email: p.email,
      createdAt: p.createdAt.toISOString(),
    };
  }
}