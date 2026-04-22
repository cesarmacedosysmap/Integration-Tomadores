import winston from 'winston';

const { combine, timestamp, label, printf } = winston.format;

const { createLogger, transports, format } = winston;

const myFormat = format.printf(({ level, message, label, timestamp }) => {
    return `${timestamp} [${label}] ${level}: ${message}`;
});

const logger = createLogger({
    transports: [
        new transports.Console(),
    ],
    format: format.combine(
        label({ label: 'Integration-Tomadores' }),
        format.timestamp({ format: 'DD/MM/YYYY HH:mm:ss' }),
        myFormat
    ),
});

export default logger;