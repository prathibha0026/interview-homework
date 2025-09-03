import { createServer } from 'node:http';
import { genSchema } from './schema';
import { createYoga } from 'graphql-yoga';
import plugins from './envelop';
import { v4 as uuid } from 'uuid';
import { Logger } from './logger';

const yogaPort = 4000;

(async () => {
  const schema = await genSchema();

  const yoga = createYoga({
    schema,
    plugins,
    context: ({ request }) => {
      
      const requestId = (request.headers.get('x-request-id') as string) || uuid();// get/generate requestId
      
      const client = (request.headers.get('client') as string) || 'unknown-client';

      //reqIdd + client
      const logger = new Logger();
      logger.setRequestId(requestId);
      logger.setClient(client);

      return {
        requestId,
        client,
        logger,
      };
    },
  });

  const server = createServer(yoga);

  server.listen(yogaPort, () => {
    console.log(`Server is listening at http://localhost:${yogaPort}/graphql`);
  });
})();