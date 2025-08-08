import { InMemoryAccountRepository } from '../infrastructure/persistence/inmemory/InMemoryAccountRepository.js';
import { InMemoryCustomerRepository } from '../infrastructure/persistence/inmemory/InMemoryCustomerRepository.js';
import { CreateAccount } from '../application/accounts/usecases/CreateAccount.js';
import { GetAccount } from '../application/accounts/usecases/GetAccount.js';
import { ListAccounts } from '../application/accounts/usecases/ListAccounts.js';
import { UpdateAccount } from '../application/accounts/usecases/UpdateAccount.js';
import { DeleteAccount } from '../application/accounts/usecases/DeleteAccount.js';
import { CreateCustomer } from '../application/customers/usecases/CreateCustomer.js';
import { GetCustomer } from '../application/customers/usecases/GetCustomer.js';
import { ListCustomers } from '../application/customers/usecases/ListCustomers.js';
import { UpdateCustomer } from '../application/customers/usecases/UpdateCustomer.js';
import { DeleteCustomer } from '../application/customers/usecases/DeleteCustomer.js';
import { AccountController } from '../infrastructure/web/http/controllers/AccountController.js';
import { CustomerController } from '../infrastructure/web/http/controllers/CustomerController.js';
export function buildContainer() {
    // Repositories (infrastructure adapters)
    const accountRepo = new InMemoryAccountRepository();
    const customerRepo = new InMemoryCustomerRepository();
    // Use cases (application layer)
    const createAccount = new CreateAccount(accountRepo, customerRepo);
    const getAccount = new GetAccount(accountRepo);
    const listAccounts = new ListAccounts(accountRepo);
    const updateAccount = new UpdateAccount(accountRepo);
    const deleteAccount = new DeleteAccount(accountRepo);
    const createCustomer = new CreateCustomer(customerRepo);
    const getCustomer = new GetCustomer(customerRepo);
    const listCustomers = new ListCustomers(customerRepo);
    const updateCustomer = new UpdateCustomer(customerRepo);
    const deleteCustomer = new DeleteCustomer(customerRepo);
    // Controllers (presentation)
    const accountController = new AccountController(createAccount, getAccount, listAccounts, updateAccount, deleteAccount);
    const customerController = new CustomerController(createCustomer, getCustomer, listCustomers, updateCustomer, deleteCustomer);
    return {
        // expose controllers
        accountController,
        customerController,
        // expose lower layers if needed
        repos: { accountRepo, customerRepo },
        usecases: {
            accounts: { createAccount, getAccount, listAccounts, updateAccount, deleteAccount },
            customers: { createCustomer, getCustomer, listCustomers, updateCustomer, deleteCustomer },
        }
    };
}
