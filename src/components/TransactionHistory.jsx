import { useState } from 'react';
import {
  ExternalLink,
  Check,
  Clock,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
} from 'lucide-react';
import { formatAddress } from '../utils/web3';

export default function TransactionHistory({ transactions }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <Check className="w-5 h-5 text-green-500" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'disputed':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      completed: 'badge-success',
      processing: 'badge-warning',
      failed: 'badge-error',
      disputed: 'badge-warning',
      pending: 'badge-info',
    };
    return badges[status] || 'badge-ghost';
  };

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.receiver.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStatus === 'all' || tx.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Transaction History</h2>
        <p className="text-gray-600">View all your cross-border transfers</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="form-control flex-1">
          <div className="input-group">
            <span>
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              placeholder="Search by hash or address..."
              className="input input-bordered w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="form-control md:w-64">
          <div className="input-group">
            <span>
              <Filter className="w-5 h-5" />
            </span>
            <select
              className="select select-bordered w-full"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="disputed">Disputed</option>
            </select>
          </div>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="card bg-base-100 border-2 border-dashed">
          <div className="card-body items-center text-center py-16">
            <Clock className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-600">No transactions found</h3>
            <p className="text-gray-500">
              {searchTerm || filterStatus !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Your transaction history will appear here'}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTransactions.map((tx) => (
            <div
              key={tx.id}
              className="card bg-base-100 border-2 hover:border-blue-300 transition-colors"
            >
              <div className="card-body">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      {getStatusIcon(tx.status)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg">
                          {tx.amount} {tx.currencyFrom} → {tx.currencyTo}
                        </h3>
                        <span className={`badge ${getStatusBadge(tx.status)}`}>
                          {tx.status}
                        </span>
                      </div>

                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">Hash:</span>
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {formatAddress(tx.hash)}
                          </code>
                          <a
                            href={`https://etherscan.io/tx/${tx.hash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-xs btn-ghost"
                            title="View on Etherscan"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>

                        <div>
                          <span className="font-semibold">From:</span>{' '}
                          <code className="text-xs">{formatAddress(tx.sender)}</code>
                        </div>

                        <div>
                          <span className="font-semibold">To:</span>{' '}
                          <code className="text-xs">{formatAddress(tx.receiver)}</code>
                        </div>

                        <div>
                          <span className="font-semibold">Date:</span> {formatDate(tx.date)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:text-right space-y-2">
                    <div className="text-2xl font-bold text-green-600">
                      {(tx.amount * tx.rate).toFixed(2)} {tx.currencyTo}
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>Rate: {tx.rate.toFixed(4)}</div>
                      <div>Gas: ${tx.gasFee.toFixed(2)}</div>
                      <div>Fee: ${tx.platformFee.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center text-sm text-gray-500">
        Showing {filteredTransactions.length} of {transactions.length} transactions
      </div>
    </div>
  );
}
