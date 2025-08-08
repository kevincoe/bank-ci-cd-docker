export class AccountMapper {
    static toDTO(entity) {
        const p = entity.toPrimitives();
        return {
            id: p.id,
            customerId: p.customerId,
            balance: p.balance,
            status: p.status,
            openedAt: p.openedAt.toISOString(),
        };
    }
}
