export const SUPPORTED_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'ETH', name: 'Ethereum', symbol: 'Ξ', flag: '⟠' },
];

export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  DISPUTED: 'disputed',
};

export const PLATFORM_FEE_PERCENTAGE = 0.5;

export const DEMO_TRANSACTIONS = [
  {
    id: '1',
    hash: '0x1234...5678',
    sender: '0xAbC1...2345',
    receiver: '0xDeF6...7890',
    amount: 500,
    currencyFrom: 'USD',
    currencyTo: 'EUR',
    rate: 0.92,
    status: 'completed',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    gasFee: 2.5,
    platformFee: 2.5,
  },
  {
    id: '2',
    hash: '0xabcd...efgh',
    sender: '0xAbC1...2345',
    receiver: '0x9876...5432',
    amount: 1000,
    currencyFrom: 'USD',
    currencyTo: 'GBP',
    rate: 0.79,
    status: 'completed',
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
    gasFee: 3.2,
    platformFee: 5.0,
  },
  {
    id: '3',
    hash: '0x9999...1111',
    sender: '0xAbC1...2345',
    receiver: '0x1111...9999',
    amount: 250,
    currencyFrom: 'EUR',
    currencyTo: 'USD',
    rate: 1.09,
    status: 'processing',
    date: new Date(Date.now() - 3600000).toISOString(),
    gasFee: 1.8,
    platformFee: 1.25,
  },
];

export const COMPARISON_SERVICES = [
  {
    name: 'GlobalSend',
    fee: 0.5,
    exchangeRate: 'Real-time',
    speed: '10-30 min',
    type: 'blockchain',
  },
  {
    name: 'Western Union',
    fee: 5.0,
    exchangeRate: 'Markup ~3%',
    speed: '1-3 days',
    type: 'traditional',
  },
  {
    name: 'Wise',
    fee: 1.5,
    exchangeRate: 'Markup ~0.5%',
    speed: '1-2 days',
    type: 'traditional',
  },
  {
    name: 'MoneyGram',
    fee: 4.5,
    exchangeRate: 'Markup ~2.5%',
    speed: '1-3 days',
    type: 'traditional',
  },
];

export const CONTRACT_ABI = [
  {
    inputs: [
      { internalType: 'address', name: '_receiver', type: 'address' },
      { internalType: 'uint256', name: '_amount', type: 'uint256' },
    ],
    name: 'createTransfer',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: '_transferId', type: 'uint256' }],
    name: 'releaseTransfer',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    name: 'transfers',
    outputs: [
      { internalType: 'address', name: 'sender', type: 'address' },
      { internalType: 'address', name: 'receiver', type: 'address' },
      { internalType: 'uint256', name: 'amount', type: 'uint256' },
      { internalType: 'bool', name: 'released', type: 'bool' },
      { internalType: 'uint256', name: 'timestamp', type: 'uint256' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
];

export const MOCK_EXCHANGE_RATES = {
  'USD/EUR': 0.92,
  'USD/GBP': 0.79,
  'USD/JPY': 149.5,
  'USD/ETH': 0.00045,
  'EUR/USD': 1.09,
  'GBP/USD': 1.27,
  'JPY/USD': 0.0067,
  'ETH/USD': 2222.22,
};
