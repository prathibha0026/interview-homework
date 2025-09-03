import winston from 'winston';

export class Logger {
  private winston: any;
  requestId: string = '';
  client: string = '';

  constructor() {
    this.winston = winston.createLogger({
      level: 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      ),
      transports: [new winston.transports.Console()],
    });
  }

  setRequestId(requestId: string) {
    this.requestId = requestId;
  }

  setClient(client: string) {
    this.client = client;
  }

  info(scope: string, message: string, meta: object = {}) {
    this.winston.info({
      scope,
      message,
      requestId: this.requestId,
      client: this.client,
      ...meta,
    });
  }

  error(scope: string, message: string, meta: object = {}) {
    this.winston.error({
      scope,
      message,
      requestId: this.requestId,
      client: this.client,
      ...meta,
    });
  }

  warn(scope: string, message: string, meta: object = {}) {
    this.winston.warn({
      scope,
      message,
      requestId: this.requestId,
      client: this.client,
      ...meta,
    });
  }
}