export class CustomerMapper {
    static toDTO(entity) {
        const p = entity.toPrimitives();
        return {
            id: p.id,
            name: p.name,
            email: p.email,
            createdAt: p.createdAt.toISOString(),
        };
    }
}
