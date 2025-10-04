import { useState, useEffect } from 'react';
import {
  TrendingUp,
  Send,
  History,
  Calculator,
  Wallet,
  Globe,
  Clock,
  Shield,
} from 'lucide-react';
import SendMoney from './SendMoney';
import TransactionHistory from './TransactionHistory';
import CostCalculator from './CostCalculator';
import { DEMO_TRANSACTIONS } from '../utils/constants';

export default function Dashboard({ wallet }) {
  const [activeTab, setActiveTab] = useState('send');
  const [transactions, setTransactions] = useState(DEMO_TRANSACTIONS);
  const [stats, setStats] = useState({
    totalSent: 0,
    totalTransactions: 0,
    avgSavings: 0,
  });

  useEffect(() => {
    const completed = transactions.filter((tx) => tx.status === 'completed');
    const totalSent = completed.reduce((sum, tx) => sum + tx.amount, 0);
    const totalFees = completed.reduce((sum, tx) => sum + tx.platformFee, 0);
    const avgSavings = totalFees > 0 ? ((totalFees / totalSent) * 100).toFixed(2) : 0;

    setStats({
      totalSent: totalSent.toFixed(2),
      totalTransactions: completed.length,
      avgSavings,
    });
  }, [transactions]);

  const handleNewTransaction = (newTx) => {
    setTransactions([newTx, ...transactions]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="navbar bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg sticky top-0 z-50">
        <div className="flex-1">
          <div className="flex items-center gap-3 px-4">
            <Globe className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">GlobalSend</h1>
              <p className="text-xs opacity-90">Blockchain Remittance System</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Sent</p>
                  <h3 className="text-3xl font-bold text-green-600">
                    ${stats.totalSent}
                  </h3>
                </div>
                <TrendingUp className="w-12 h-12 text-green-500 opacity-20" />
              </div>
            </div>
          </div>

          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Transactions</p>
                  <h3 className="text-3xl font-bold text-blue-600">
                    {stats.totalTransactions}
                  </h3>
                </div>
                <History className="w-12 h-12 text-blue-500 opacity-20" />
              </div>
            </div>
          </div>

          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Wallet Balance</p>
                  <h3 className="text-3xl font-bold text-purple-600">
                    {parseFloat(wallet?.balance || 0).toFixed(4)} ETH
                  </h3>
                </div>
                <Wallet className="w-12 h-12 text-purple-500 opacity-20" />
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-white shadow-xl mb-8">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-green-500" />
              <h2 className="text-xl font-bold">Why GlobalSend?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                <div className="p-2 bg-green-500 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-900">Low Fees</h3>
                  <p className="text-sm text-green-700">
                    Only 0.5% platform fee + minimal gas costs
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900">Fast Transfers</h3>
                  <p className="text-sm text-blue-700">
                    Complete in 10-30 minutes vs 1-3 days
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                <div className="p-2 bg-purple-500 rounded-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-purple-900">Secure</h3>
                  <p className="text-sm text-purple-700">
                    Smart contract escrow protection
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tabs tabs-boxed bg-white p-2 mb-6 shadow-lg">
          <button
            className={`tab gap-2 ${activeTab === 'send' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('send')}
          >
            <Send className="w-4 h-4" />
            Send Money
          </button>
          <button
            className={`tab gap-2 ${activeTab === 'history' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <History className="w-4 h-4" />
            History
          </button>
          <button
            className={`tab gap-2 ${activeTab === 'calculator' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('calculator')}
          >
            <Calculator className="w-4 h-4" />
            Cost Calculator
          </button>
        </div>

        <div className="card bg-white shadow-xl">
          <div className="card-body">
            {activeTab === 'send' && (
              <SendMoney wallet={wallet} onTransactionCreated={handleNewTransaction} />
            )}
            {activeTab === 'history' && <TransactionHistory transactions={transactions} />}
            {activeTab === 'calculator' && <CostCalculator />}
          </div>
        </div>
      </div>
    </div>
  );
}
