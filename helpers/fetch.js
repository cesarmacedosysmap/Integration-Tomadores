import fetch from 'node-fetch';
import logger from "./logger.js";

const request = async (method, headers, url, parameters) => {
    try {
        logger.info(`[Helpers/request - request] - method: ${method}, starting request url: ${url}`);

        const r = await fetch(url, {
            method: method.toUpperCase(),
            headers,
            body: parameters
        })

        logger.info(`[Helpers/request - request] - finishing request method`);

        return r;
    } catch (error) {
        logger.error(`[Helpers/request - request] - error in request url: ${url}`);
        logger.error(`[Helpers/request - request] - error: ${error.stack}`);
        throw error;
    }
};

export default request