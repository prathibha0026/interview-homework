import { Plugin } from '@envelop/core';
import { ExecutionResult } from 'graphql';
import { ContextType } from '../types';

export const useRequestIdExtension = (): Plugin<ContextType> => {
  return {
    onExecute() {
      return {
        onExecuteDone({ result, args }) {
          const context = args.contextValue as ContextType;

          if (result && typeof result === 'object') {
            (result as ExecutionResult).extensions = {
              ...(result as ExecutionResult).extensions,
              requestId: context.requestId,
            };
          }
        },
      };
    },
  };
};