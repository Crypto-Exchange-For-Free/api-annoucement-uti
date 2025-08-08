import config from 'config';
import winston, { LoggerOptions } from 'winston';

export const getLoggerOptions = (): LoggerOptions => {
  const transports = [];

  if (config.get<string>('env') !== 'development') {
    transports.push(new winston.transports.Console());
  } else {
    transports.push(
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.cli(),
          winston.format.splat(),
          winston.format.printf(
            ({ level, message, context, timestamp, stack, trace }) => {
              return `${timestamp} [${
                context || 'no-context'
              }]\t ${level}: ${message} ${stack ? stack : ''} ${
                trace ? trace : ''
              }`;
            },
          ),
        ),
      }),
    );
  }

  return {
    level: config.get('logs.level'),
    levels: winston.config.npm.levels,
    format: winston.format.combine(
      winston.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss',
      }),
      winston.format.errors({ stack: true }),
      winston.format.splat(),
      winston.format.json(),
    ),
    transports: [
      ...transports,
      new winston.transports.File({
        dirname: 'logs',
        filename: 'error.log',
        level: 'error',
      }),
      new winston.transports.File({
        dirname: 'logs',
        filename: 'info.log',
        level: 'info',
      }),
    ],
  };
};

const loggerOptionQuery = getLoggerOptions();
const LoggerQuery = winston.createLogger({
  ...loggerOptionQuery,
  transports: [
    new winston.transports.File({
      dirname: 'logs',
      filename: 'query-info.log',
      level: 'info',
    }),
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.printf(({ message }) => {
          return message;
        }),
      ),
    }),
  ],
});

export const logQuery = (msg: string) => {
  const message = msg.replace('Executing (default): ', '');
  LoggerQuery.info(message);
};
