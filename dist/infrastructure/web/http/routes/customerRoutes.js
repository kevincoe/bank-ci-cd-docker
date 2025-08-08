export function customerRoutes(app, controller) {
    app.post('/customers', {
        schema: {
            tags: ['Customers'],
            body: { $ref: 'CreateCustomerBody#' },
            response: {
                201: { $ref: 'CreateEntityResponse#' },
                400: { $ref: 'ErrorResponse#' },
                422: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.create);
    app.get('/customers', {
        schema: {
            tags: ['Customers'],
            response: {
                200: { $ref: 'CustomerList#' }
            }
        }
    }, controller.list);
    app.get('/customers/:id', {
        schema: {
            tags: ['Customers'],
            params: { $ref: 'IdParam#' },
            response: {
                200: { $ref: 'Customer#' },
                404: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.get);
    app.put('/customers/:id', {
        schema: {
            tags: ['Customers'],
            params: { $ref: 'IdParam#' },
            body: { $ref: 'UpdateCustomerBody#' },
            response: {
                204: { type: 'null' },
                400: { $ref: 'ErrorResponse#' },
                404: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.update);
    app.delete('/customers/:id', {
        schema: {
            tags: ['Customers'],
            params: { $ref: 'IdParam#' },
            response: {
                204: { type: 'null' },
                404: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.delete);
}
