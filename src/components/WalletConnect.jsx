import { useState, useEffect } from 'react';
import { Wallet, LogOut, AlertCircle } from 'lucide-react';
import { connectWallet, checkMetaMaskInstalled, formatAddress } from '../utils/web3';

export default function WalletConnect({ onConnect, connectedWallet }) {
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState('');

  const handleConnect = async () => {
    setConnecting(true);
    setError('');

    try {
      if (!checkMetaMaskInstalled()) {
        setError('MetaMask not installed');
        window.open('https://metamask.io/download/', '_blank');
        return;
      }

      const wallet = await connectWallet();
      onConnect(wallet);
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = () => {
    onConnect(null);
  };

  if (connectedWallet) {
    return (
      <div className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg">
        <Wallet className="w-5 h-5" />
        <div className="flex flex-col">
          <span className="text-xs opacity-90">Connected</span>
          <span className="font-semibold">{formatAddress(connectedWallet.address)}</span>
        </div>
        <div className="border-l border-white/30 pl-3 ml-3">
          <span className="text-xs opacity-90">Balance</span>
          <div className="font-semibold">{parseFloat(connectedWallet.balance).toFixed(4)} ETH</div>
        </div>
        <button
          onClick={handleDisconnect}
          className="ml-2 hover:bg-white/20 p-2 rounded-lg transition-colors"
          title="Disconnect"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={handleConnect}
        disabled={connecting}
        className="btn btn-primary gap-2"
      >
        {connecting ? (
          <>
            <span className="loading loading-spinner loading-sm"></span>
            Connecting...
          </>
        ) : (
          <>
            <Wallet className="w-5 h-5" />
            Connect MetaMask
          </>
        )}
      </button>

      {error && (
        <div className="alert alert-error mt-3 shadow-lg">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
