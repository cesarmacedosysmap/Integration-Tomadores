import request from "./fetch.js"
import Config from "../config/config.js";
import logger from "./logger.js";

const runEmployee = async () => {
    try {
        const url = `${Config.ssg.url}/api/services/userservice.asp`;
        const header = { 'Content-Type': 'application/x-www-form-urlencoded' };
        let data = new URLSearchParams();
        data.append('method', 'Login');
        data.append('login', Config.ssg.user);
        data.append('password', Config.ssg.password);

        const r = await request('POST', header, url, data);
        if (r.ok) {
            let result;

            result = await r.json();
            if (result.IsError) {
                const text = JSON.stringify(result);
                logger.error(`[Helpers/runEmployee] - sendPeoplenect] `, text);
                return;
            }

            const pheader = { 'Content-Type': 'application/json', };
            const token = result.ReturnObject.UserToken;
            await sleep(6000);
            const body = JSON.stringify({ Hash: Config.ssg.hash });
            const run = await request('POST', pheader,
                `${Config.ssg.url}/api/${token}/employee-association/update-employee-adp`, body);
            if (run.ok) {
                const resp = await run.json();
                if (resp.IsError) {
                    logger.error(`[Helpers/runEmployee - end-point] ${JSON.stringify(resp)}`);
                    return;
                } else {
                    logger.info(`[Helpers/runEmployee] - sucess run employee adp`);
                    return;
                }
            } else {
                const text = await run.text();
                logger.error(`[Helpers/runEmployee] `, text);
                return;
            }
        } else {
            const body = await r.text();
            logger.error(`[Helpers/runEmployee] `, body);
            return;
        }
    } catch (err) {
        logger.error(`[Helpers/runEmployee] `, err.stack);
        return
    }
}

const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export default runEmployee  