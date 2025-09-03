import * as fs from 'fs';
import * as path from 'path';
import addressTable from '../../../data/addresses.json';
import { Addresses, Address, Args } from './types';
import { GraphQLError } from 'graphql';


const filePath = path.join(process.cwd(), 'data', 'addresses.json');
let addresses: Addresses = { ...addressTable };

const _getAddress = (username: string): Address | null => {
  return addresses[username];
};

export const getAddress = (_: any, args: Args, context: any): Address => {
  context.logger.info('getAddress', 'Enter resolver');
  const address = _getAddress(args.username);
  if (address) {
    context.logger.info('getAddress', 'Returning address');
    return address;
  }
  context.logger.error('getAddress', 'No address found');
  throw new GraphQLError('No address found in getAddress resolver');
};

export const addAddress = (
  _: any,
  { username, address }: { username: string; address: Address },
  context: any
): Address => {
  try {
    context.logger.info('addAddress', `Saving address for ${username}`);

    console.log('Saving to file:', filePath);

    // Add/overwrite
    addresses[username] = address;

    // Ensure directory exists
    const folder = path.dirname(filePath);
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
    }

    // write to file
    fs.writeFileSync(filePath, JSON.stringify(addresses, null, 2), 'utf-8');

    context.logger.info('addAddress', 'Address saved successfully');
    return address;
  } catch (err: any) {
    console.error('addAddress error:', err); // log error
    context.logger.error('addAddress', `Error saving address: ${err.message}`);
    throw new GraphQLError('Failed to save address');
  }
};