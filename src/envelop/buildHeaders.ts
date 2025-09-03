import type { Plugin } from '@envelop/core';
import { v4 as uuid } from 'uuid';
import { ContextType } from '../types';
import { GraphQLError } from 'graphql';

export const buildHeaders = (): Plugin<ContextType> => {
  return {
    onContextBuilding({ context, extendContext }) {
      const requestId = uuid();

      // Get req from context
      const client = context.req?.headers?.['client'];

      if (!client) {
        // header is missing then throw an error
        throw new GraphQLError('Missing required header: client');
      }

      // Add requestId and client to context
      extendContext({
        requestId: requestId,
        client: client as string,
      });
    },
  };
};
