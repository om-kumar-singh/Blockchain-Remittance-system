import { useState, useEffect } from 'react';
import WalletConnect from './components/WalletConnect';
import Dashboard from './components/Dashboard';
import { Globe, Shield, Zap, Users } from 'lucide-react';

function App() {
  const [wallet, setWallet] = useState(null);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
          setWallet(null);
        }
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', () => {});
        window.ethereum.removeListener('chainChanged', () => {});
      }
    };
  }, []);

  if (!wallet) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
        <div className="navbar bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-xl">
          <div className="flex-1">
            <div className="flex items-center gap-3 px-4">
              <Globe className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">GlobalSend</h1>
                <p className="text-sm opacity-90">Blockchain Remittance System</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Fast, Secure, Low-Cost
            </h2>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              Cross-Border Money Transfers
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Send money globally in minutes with blockchain technology. Save up to 90% on
              fees compared to traditional services.
            </p>

            <div className="card bg-white shadow-2xl max-w-md mx-auto mb-12">
              <div className="card-body items-center text-center p-8">
                <Globe className="w-20 h-20 text-green-500 mb-4" />
                <h3 className="text-2xl font-bold mb-4">Connect Your Wallet</h3>
                <p className="text-gray-600 mb-6">
                  Connect your MetaMask wallet to start sending money globally
                </p>
                <WalletConnect onConnect={setWallet} connectedWallet={wallet} />

                <div className="divider">OR</div>

                <div className="text-sm text-gray-500">
                  Don't have MetaMask?{' '}
                  <a
                    href="https://metamask.io/download/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link link-primary"
                  >
                    Install it here
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="card bg-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="p-4 bg-green-100 rounded-full mb-4">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-bold text-lg">Lightning Fast</h4>
                <p className="text-sm text-gray-600">
                  Transfers complete in 10-30 minutes vs 1-3 days
                </p>
              </div>
            </div>

            <div className="card bg-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="p-4 bg-blue-100 rounded-full mb-4">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-lg">Secure Escrow</h4>
                <p className="text-sm text-gray-600">
                  Smart contract protection for every transaction
                </p>
              </div>
            </div>

            <div className="card bg-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="p-4 bg-purple-100 rounded-full mb-4">
                  <Globe className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-bold text-lg">Global Reach</h4>
                <p className="text-sm text-gray-600">
                  Send to 100+ countries instantly
                </p>
              </div>
            </div>

            <div className="card bg-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="p-4 bg-yellow-100 rounded-full mb-4">
                  <Users className="w-8 h-8 text-yellow-600" />
                </div>
                <h4 className="font-bold text-lg">Low Fees</h4>
                <p className="text-sm text-gray-600">Only 0.5% fee vs 5% traditional</p>
              </div>
            </div>
          </div>

          <div className="card bg-white shadow-xl mb-12">
            <div className="card-body">
              <h3 className="text-2xl font-bold mb-6 text-center">How It Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <h4 className="font-bold mb-2">Connect Wallet</h4>
                  <p className="text-sm text-gray-600">
                    Link your MetaMask wallet securely to the platform
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <h4 className="font-bold mb-2">Enter Details</h4>
                  <p className="text-sm text-gray-600">
                    Input amount, currency, and recipient wallet address
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <h4 className="font-bold mb-2">Send Money</h4>
                  <p className="text-sm text-gray-600">
                    Confirm and send - funds arrive in minutes
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-xl">
            <div className="card-body text-center">
              <h3 className="text-3xl font-bold mb-4">Save Money. Send Faster.</h3>
              <p className="text-xl mb-6 opacity-90">
                Join thousands using GlobalSend for international transfers
              </p>
              <div className="stats stats-vertical lg:stats-horizontal shadow bg-white text-gray-800">
                <div className="stat">
                  <div className="stat-title">Average Savings</div>
                  <div className="stat-value text-green-600">$45</div>
                  <div className="stat-desc">Per $1,000 transfer</div>
                </div>

                <div className="stat">
                  <div className="stat-title">Transfer Speed</div>
                  <div className="stat-value text-blue-600">20 min</div>
                  <div className="stat-desc">Average completion time</div>
                </div>

                <div className="stat">
                  <div className="stat-title">Platform Fee</div>
                  <div className="stat-value text-purple-600">0.5%</div>
                  <div className="stat-desc">Industry lowest rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <Dashboard wallet={wallet} />;
}

export default App;
