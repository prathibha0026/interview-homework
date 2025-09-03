import { IncomingMessage } from 'http';
import { Logger } from '../logger';

export type ContextType = {
  requestId: string;
  logger: Logger;
  client?: string;
  req: IncomingMessage
};
