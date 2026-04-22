import express from 'express';
import logger from './helpers/logger.js';
import { CustomersAdp, EmployeeAdp } from './service/schedule.js';

const app = express();

app.use(express.json());

(async () => {
    await CustomersAdp();
    await EmployeeAdp();
})();


const PORT = 5000;

app.listen(PORT, () => {
    logger.info(`[App] Server running`);
});