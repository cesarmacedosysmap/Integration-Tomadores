import dotenv from "dotenv";
const env = dotenv.config();


const Config = {
    customerSchedule: { hour: Number(process.env.CUSTOMER_HOUR), minute: Number(process.env.CUSTOMER_MINUTE) },
    employeeSchedule: { hour: Number(process.env.EMPLOYEE_HOUR), minute: Number(process.env.EMPLOYEE_MINUTE) },
    ssg: { url: process.env.URL_SSG, user: process.env.SSG_USER, password: process.env.SSG_PASSWORD, hash: process.env.HASH }
}

export default Config;