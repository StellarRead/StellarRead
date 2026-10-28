import { getWalletBalance } from 'thirdweb/wallets';
import { createThirdwebClient } from 'thirdweb';
import { THIRDWEB_CLIENT_ID } from '../contracts/contractConfig';
import { celoMainnet } from '../lib/web3';

const client = createThirdwebClient({
  clientId: THIRDWEB_CLIENT_ID,
});

export async function checkWalletBalance(address: string): Promise<{
  balance: string;
  hasEnoughForGas: boolean;
  balanceInCelo: number;
}> {
  try {
    const result = await getWalletBalance({
      address,
      client,
      chain: celoMainnet,
    });

    const balanceInCelo = parseFloat(result.displayValue);

    return {
      balance: result.displayValue,
      hasEnoughForGas: balanceInCelo > 0,
      balanceInCelo,
    };
  } catch (error) {
    console.error('Failed to check balance:', error);
    return {
      balance: '0',
      hasEnoughForGas: false,
      balanceInCelo: 0,
    };
  }
}
