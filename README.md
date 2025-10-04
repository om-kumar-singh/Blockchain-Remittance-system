# GlobalSend - Blockchain Cross-Border Remittance System

A modern, secure, and low-cost cross-border money transfer platform built on blockchain technology.

## Features

### Core Functionality
- **MetaMask Wallet Integration** - Secure Web3 authentication
- **Multi-Currency Support** - USD, EUR, GBP, JPY, and ETH
- **Real-Time Exchange Rates** - Live currency conversion
- **Smart Contract Escrow** - Secure fund management
- **Transaction History** - Blockchain-verified records
- **QR Code Payments** - Easy recipient identification
- **Cost Calculator** - Compare fees with traditional services

### Key Benefits
- **Low Fees**: Only 0.5% platform fee vs 5% traditional services
- **Fast Transfers**: 10-30 minutes vs 1-3 days
- **Secure**: Smart contract escrow protection
- **Transparent**: All costs shown upfront
- **Global**: Send to 100+ countries

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS + DaisyUI for styling
- Lucide React for icons

### Blockchain
- Ethers.js for Ethereum interaction
- Web3.js for wallet connectivity
- Solidity smart contracts
- MetaMask for authentication

### Backend
- Netlify Functions (serverless)
- Supabase for database
- Node.js runtime

### Deployment
- Netlify static hosting
- Ethereum network integration
- Environment-based configuration

## Getting Started

### Prerequisites
- Node.js 18 or higher
- MetaMask browser extension
- Git

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd globalsend
```

2. Install dependencies
```bash
npm install
```

3. Environment variables are pre-configured in `.env`

4. Start development server
```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

### MetaMask Setup
1. Install MetaMask from https://metamask.io/download/
2. Create or import a wallet
3. Switch to Sepolia test network for testing
4. Get test ETH from https://sepoliafaucet.com

## Project Structure

```
project/
├── src/
│   ├── components/          # React components
│   │   ├── WalletConnect.jsx
│   │   ├── Dashboard.jsx
│   │   ├── SendMoney.jsx
│   │   ├── TransactionHistory.jsx
│   │   └── CostCalculator.jsx
│   ├── contracts/           # Solidity smart contracts
│   │   └── Remittance.sol
│   ├── utils/              # Utility functions
│   │   ├── web3.js         # Blockchain utilities
│   │   └── constants.js    # App constants
│   ├── types/              # TypeScript definitions
│   ├── App.tsx             # Main application
│   └── main.tsx            # Entry point
├── netlify/
│   └── functions/          # Serverless functions
│       ├── exchange-rates.js
│       ├── gas-estimator.js
│       └── transaction-history.js
├── netlify.toml            # Netlify configuration
└── DEPLOYMENT.md           # Deployment guide
```

## Usage

### Connect Wallet
1. Click "Connect MetaMask" button
2. Approve connection in MetaMask
3. Your wallet address and balance will display

### Send Money
1. Navigate to "Send Money" tab
2. Select source and destination currencies
3. Enter amount to send
4. Input recipient wallet address
5. Review exchange rate and fees
6. Click "Send Money" and confirm in MetaMask
7. Transaction will appear in history

### View History
1. Navigate to "History" tab
2. See all your transactions
3. Filter by status
4. Search by hash or address
5. Click external link to view on Etherscan

### Compare Costs
1. Navigate to "Cost Calculator" tab
2. Enter transfer amount
3. Select currencies
4. Compare GlobalSend vs traditional services
5. See potential savings

## Smart Contract

The Remittance smart contract provides:
- Escrow functionality for secure transfers
- Automatic time-based release (24 hours)
- Dispute resolution mechanism
- Platform fee management (0.5%)
- Multi-currency support

Contract features:
- `createTransfer()` - Create new transfer with escrow
- `releaseTransfer()` - Manually release funds
- `autoReleaseTransfer()` - Auto-release after 24 hours
- `disputeTransfer()` - Initiate dispute
- `resolveDispute()` - Admin dispute resolution

## API Endpoints

### Exchange Rates
```
GET /.netlify/functions/exchange-rates
GET /.netlify/functions/exchange-rates?from=USD&to=EUR
```

### Gas Estimation
```
GET /.netlify/functions/gas-estimator
GET /.netlify/functions/gas-estimator?speed=fast
```

### Transaction History
```
GET /.netlify/functions/transaction-history?address=0x...
POST /.netlify/functions/transaction-history
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Netlify
```bash
npm run build
netlify deploy --prod
```

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- DaisyUI for UI components

## Security

- MetaMask wallet authentication
- Smart contract escrow system
- Row Level Security with Supabase
- CORS-protected API endpoints
- Secure environment variable handling

## Testing

### Test Workflow
1. Connect MetaMask with test wallet
2. Ensure Sepolia network selected
3. Get test ETH from faucet
4. Create test transaction
5. Verify transaction in history
6. Check Etherscan for confirmation

## Comparison with Traditional Services

| Feature | GlobalSend | Western Union | Wise | MoneyGram |
|---------|-----------|---------------|------|-----------|
| Fee | 0.5% | 5.0% | 1.5% | 4.5% |
| Exchange Markup | 0% | ~3% | ~0.5% | ~2.5% |
| Speed | 10-30 min | 1-3 days | 1-2 days | 1-3 days |
| Technology | Blockchain | Traditional | Digital | Traditional |

## Roadmap

- [ ] Mobile app development
- [ ] More currency support
- [ ] Recurring transfers
- [ ] Multi-signature wallets
- [ ] Payment links
- [ ] API for third-party integration
- [ ] KYC/AML compliance features

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For support:
- Open an issue on GitHub
- Check documentation
- Review smart contract code

## Acknowledgments

- Built with React and Ethereum
- UI powered by Tailwind CSS and DaisyUI
- Icons from Lucide React
- Hosted on Netlify

---

Made with blockchain technology for a better financial future.
