interface Window {
  ethereum?: {
    isMetaMask?: boolean;
    request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
    on: (event: string, callback: (...args: unknown[]) => void) => void;
    removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
  };
}

interface WalletInfo {
  address: string;
  balance: string;
  provider: unknown;
  signer: unknown;
}

interface Transaction {
  id: string;
  hash: string;
  sender: string;
  receiver: string;
  amount: number;
  currencyFrom: string;
  currencyTo: string;
  rate: number;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'disputed';
  date: string;
  gasFee: number;
  platformFee: number;
}

interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}
