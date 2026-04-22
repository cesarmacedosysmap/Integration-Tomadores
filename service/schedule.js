import schedule from "node-schedule";
import logger from "../helpers/logger.js";
import Config from "../config/config.js";
import run from "../helpers/runCstomerAdp.js";
import runEmployee from "../helpers/runEmployeeAdp.js";

const CustomersAdp = async () => {
    try {
        logger.info(`[Service/schedule - CustomersAdp] - Scheduled  start`);
        const hour = Config.customerSchedule.hour;
        const minute =  Config.customerSchedule.minute;
        logger.info(`[Service/schedule - CustomersAdp] - Scheduled for ${hour}:${minute}`);

        const rule = new schedule.RecurrenceRule();
        rule.dayOfWeek = [1, 2, 3, 4, 5, 6, 7];
        rule.hour = hour;
        rule.minute = minute;

        schedule.scheduleJob(rule, async () => {
             await run();
        });
    } catch (error) {
        logger.error(`[Service/schedule - CustomersAdp] - ${error.stack}`);
    }
}

const EmployeeAdp = async () => {
    try {
        logger.info(`[Service/schedule - EmployeeAdp] - Scheduled  start`);
        const hour = Config.employeeSchedule.hour;
        const minute =  Config.employeeSchedule.minute;
        logger.info(`[Service/schedule - EmployeeAdp] - Scheduled for ${hour}:${minute}`);

        const rule = new schedule.RecurrenceRule();
        rule.dayOfWeek = [1, 2, 3, 4, 5, 6, 7];
        rule.hour = hour;
        rule.minute = minute;

        schedule.scheduleJob(rule, async () => {
             await runEmployee();
        });
    } catch (error) {
        logger.error(`[Service/schedule - EmployeeAdp] - ${error.stack}`);
    }
}

export { CustomersAdp, EmployeeAdp }