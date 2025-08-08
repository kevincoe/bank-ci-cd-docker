export function accountRoutes(app, controller) {
    app.post('/accounts', {
        schema: {
            tags: ['Accounts'],
            body: { $ref: 'CreateAccountBody#' },
            response: {
                201: { $ref: 'CreateEntityResponse#' },
                400: { $ref: 'ErrorResponse#' },
                422: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.create);
    app.get('/accounts', {
        schema: {
            tags: ['Accounts'],
            response: {
                200: { $ref: 'AccountList#' }
            }
        }
    }, controller.list);
    app.get('/accounts/:id', {
        schema: {
            tags: ['Accounts'],
            params: { $ref: 'IdParam#' },
            response: {
                200: { $ref: 'Account#' },
                404: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.get);
    app.put('/accounts/:id', {
        schema: {
            tags: ['Accounts'],
            params: { $ref: 'IdParam#' },
            body: { $ref: 'UpdateAccountBody#' },
            response: {
                204: { type: 'null' },
                400: { $ref: 'ErrorResponse#' },
                404: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.update);
    app.delete('/accounts/:id', {
        schema: {
            tags: ['Accounts'],
            params: { $ref: 'IdParam#' },
            response: {
                204: { type: 'null' },
                404: { $ref: 'ErrorResponse#' }
            }
        }
    }, controller.delete);
}
