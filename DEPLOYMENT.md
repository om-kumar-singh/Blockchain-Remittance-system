# GlobalSend - Deployment Guide

## Overview
GlobalSend is a blockchain-based cross-border remittance system built with React, Ethereum smart contracts, and Netlify.

## Prerequisites
- Node.js 18+ installed
- MetaMask browser extension
- Netlify account
- Git repository

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
The `.env` file is already configured with:
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key

### 3. Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Netlify Deployment

### Option 1: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Option 2: Git Integration
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" > "Import an existing project"
4. Connect your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables in Netlify dashboard
7. Deploy!

### Option 3: Manual Deploy
```bash
# Build the project
npm run build

# Deploy the dist folder via Netlify UI drag-and-drop
```

## Smart Contract Deployment

The Remittance smart contract (`src/contracts/Remittance.sol`) can be deployed to Ethereum networks:

### Using Remix IDE
1. Go to [Remix IDE](https://remix.ethereum.org)
2. Create new file `Remittance.sol`
3. Paste the contract code
4. Compile with Solidity 0.8.0+
5. Deploy to:
   - **Sepolia Testnet** (recommended for testing)
   - **Ethereum Mainnet** (for production)

### Using Hardhat
```bash
# Install Hardhat
npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers

# Initialize Hardhat project
npx hardhat

# Deploy script (create in scripts/deploy.js)
npx hardhat run scripts/deploy.js --network sepolia
```

## Configuration

### Update Contract Address
After deploying the smart contract, update the contract address in:
- `src/utils/constants.js` - Add `CONTRACT_ADDRESS` constant

### Netlify Functions
The following serverless functions are included:
- `/netlify/functions/exchange-rates.js` - Currency exchange rates
- `/netlify/functions/gas-estimator.js` - Gas fee estimation
- `/netlify/functions/transaction-history.js` - Transaction management

## Features

### Core Features
- MetaMask wallet integration
- Multi-currency support (USD, EUR, GBP, JPY, ETH)
- Real-time exchange rates
- Transaction history with blockchain verification
- Cost comparison calculator
- QR code payment system
- Smart contract escrow

### Security Features
- Row Level Security with Supabase
- Smart contract escrow system
- MetaMask authentication
- Dispute resolution mechanism

## Testing

### MetaMask Setup
1. Install MetaMask extension
2. Create/import wallet
3. Switch to Sepolia test network
4. Get test ETH from [Sepolia Faucet](https://sepoliafaucet.com)

### Test Transactions
1. Connect MetaMask wallet
2. Enter transaction details
3. Confirm transaction in MetaMask
4. View transaction in history

## Production Checklist

- [ ] Deploy smart contract to mainnet
- [ ] Update contract address in code
- [ ] Configure production environment variables
- [ ] Set up real exchange rate API (CoinGecko/OpenExchangeRates)
- [ ] Enable monitoring and analytics
- [ ] Set up error tracking (Sentry)
- [ ] Configure custom domain
- [ ] Enable HTTPS
- [ ] Test all features thoroughly
- [ ] Audit smart contract

## API Integration

### Exchange Rates API
Replace mock data with real API:
```javascript
// Example: CoinGecko API
const API_KEY = 'your_api_key';
const response = await fetch(
  `https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd,eur,gbp`
);
```

### Gas Estimation API
```javascript
// Example: Etherscan Gas Tracker
const response = await fetch(
  `https://api.etherscan.io/api?module=gastracker&action=gasoracle&apikey=${API_KEY}`
);
```

## Support & Resources

- [Ethereum Documentation](https://ethereum.org/en/developers/docs/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Netlify Documentation](https://docs.netlify.com/)
- [Supabase Documentation](https://supabase.com/docs)
- [DaisyUI Components](https://daisyui.com/components/)

## License
MIT License

## Contact
For support, please open an issue in the repository.
