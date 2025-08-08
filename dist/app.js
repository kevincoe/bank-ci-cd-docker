import Fastify from 'fastify';
import { accountRoutes } from './infrastructure/web/http/routes/accountRoutes.js';
import { customerRoutes } from './infrastructure/web/http/routes/customerRoutes.js';
import { errorHandler } from './infrastructure/web/http/errors/errorHandler.js';
import { buildContainer } from './container/container.js';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
export async function buildApp() {
    const app = Fastify({
        logger: {
            level: 'info'
        }
    });
    const container = buildContainer();
    app.setErrorHandler(errorHandler);
    await app.register(cors, { origin: true });
    await app.register(helmet);
    // Register shared schemas for reuse in route schemas
    app.addSchema({
        $id: 'ErrorResponse',
        type: 'object',
        properties: {
            error: { type: 'string' },
            message: { type: 'string' }
        },
        required: ['error', 'message']
    });
    app.addSchema({
        $id: 'Customer',
        type: 'object',
        properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            createdAt: { type: 'string', format: 'date-time' }
        },
        required: ['id', 'name', 'email', 'createdAt']
    });
    app.addSchema({
        $id: 'CustomerList',
        type: 'array',
        items: { $ref: 'Customer#' }
    });
    app.addSchema({
        $id: 'CreateCustomerBody',
        type: 'object',
        properties: {
            name: { type: 'string', minLength: 2 },
            email: { type: 'string', format: 'email' }
        },
        required: ['name', 'email']
    });
    app.addSchema({
        $id: 'UpdateCustomerBody',
        type: 'object',
        properties: {
            name: { type: 'string', minLength: 2 },
            email: { type: 'string', format: 'email' }
        },
        additionalProperties: false
    });
    app.addSchema({
        $id: 'CreateEntityResponse',
        type: 'object',
        properties: { id: { type: 'string' } },
        required: ['id']
    });
    app.addSchema({
        $id: 'IdParam',
        type: 'object',
        properties: { id: { type: 'string' } },
        required: ['id']
    });
    app.addSchema({
        $id: 'Account',
        type: 'object',
        properties: {
            id: { type: 'string' },
            customerId: { type: 'string' },
            balance: { type: 'number' },
            status: { type: 'string', enum: ['active', 'closed'] },
            openedAt: { type: 'string', format: 'date-time' }
        },
        required: ['id', 'customerId', 'balance', 'status', 'openedAt']
    });
    app.addSchema({
        $id: 'AccountList',
        type: 'array',
        items: { $ref: 'Account#' }
    });
    app.addSchema({
        $id: 'CreateAccountBody',
        type: 'object',
        properties: {
            customerId: { type: 'string' },
            initialBalance: { type: 'number', minimum: 0 }
        },
        required: ['customerId']
    });
    app.addSchema({
        $id: 'UpdateAccountBody',
        type: 'object',
        properties: {
            balance: { type: 'number', minimum: 0 },
            status: { type: 'string', enum: ['active', 'closed'] }
        },
        additionalProperties: false
    });
    // Register Swagger and Swagger UI
    app.register(swagger, {
        openapi: {
            info: {
                title: 'Bank API',
                description: 'CRUD API for customers and accounts',
                version: '0.1.0'
            },
            servers: [
                { url: '/api', description: 'API base' }
            ]
        }
    });
    app.register(swaggerUi, {
        routePrefix: '/docs',
        uiConfig: {
            docExpansion: 'list',
            deepLinking: false
        }
    });
    // Root landing route
    app.get('/', {
        schema: {
            tags: ['System'],
            response: { 200: { type: 'object', properties: { message: { type: 'string' }, docs: { type: 'string' } }, required: ['message', 'docs'] } }
        }
    }, async () => ({ message: 'Bank API', docs: '/docs' }));
    // Health check
    app.get('/api/healthz', {
        schema: {
            tags: ['System'],
            response: { 200: { type: 'object', properties: { status: { type: 'string' } }, required: ['status'] } }
        }
    }, async () => ({ status: 'ok' }));
    app.register(async (instance) => {
        accountRoutes(instance, container.accountController);
        customerRoutes(instance, container.customerController);
    }, { prefix: '/api' });
    return app;
}
