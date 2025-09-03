import { getAddress, addAddress } from "./address/address";
import { Address, Args } from "./address/types";

export const resolvers = {
  Query: {
    address: (parent: any, args: Args, context: any, info: any): Address => {
      return getAddress(parent, args, context);
    },
  },
  Mutation: {
    addAddress: (
      parent: any,
      { username, address }: { username: string; address: Address },
      context: any,
      info: any
    ): Address => {
      return addAddress(parent, { username, address }, context);
    },
  },
};