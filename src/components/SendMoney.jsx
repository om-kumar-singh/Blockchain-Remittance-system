import { useState, useEffect } from 'react';
import {
  Send,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  Loader,
  RefreshCw,
  QrCode,
} from 'lucide-react';
import QRCode from 'qrcode';
import {
  SUPPORTED_CURRENCIES,
  MOCK_EXCHANGE_RATES,
  PLATFORM_FEE_PERCENTAGE,
} from '../utils/constants';
import { sendTransaction, estimateGasFee, isValidAddress } from '../utils/web3';

export default function SendMoney({ wallet, onTransactionCreated }) {
  const [formData, setFormData] = useState({
    amount: '',
    currencyFrom: 'USD',
    currencyTo: 'EUR',
    receiverAddress: '',
  });
  const [exchangeRate, setExchangeRate] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [gasFee, setGasFee] = useState(0);
  const [platformFee, setPlatformFee] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    const pair = `${formData.currencyFrom}/${formData.currencyTo}`;
    const rate = MOCK_EXCHANGE_RATES[pair] || 1;
    setExchangeRate(rate);

    if (formData.amount) {
      const amount = parseFloat(formData.amount);
      const converted = amount * rate;
      const pFee = amount * (PLATFORM_FEE_PERCENTAGE / 100);
      const gFee = 2.5;

      setConvertedAmount(converted);
      setPlatformFee(pFee);
      setGasFee(gFee);
      setTotalCost(amount + pFee + gFee);
    } else {
      setConvertedAmount(0);
      setPlatformFee(0);
      setTotalCost(0);
    }
  }, [formData.amount, formData.currencyFrom, formData.currencyTo]);

  const generateQRCode = async () => {
    try {
      const paymentData = JSON.stringify({
        to: formData.receiverAddress,
        amount: formData.amount,
        currency: formData.currencyFrom,
      });
      const qr = await QRCode.toDataURL(paymentData);
      setQrCode(qr);
      setShowQR(true);
    } catch (err) {
      console.error('Error generating QR code:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      if (!wallet) {
        throw new Error('Please connect your wallet first');
      }

      if (!formData.receiverAddress || !isValidAddress(formData.receiverAddress)) {
        throw new Error('Please enter a valid receiver address');
      }

      if (!formData.amount || parseFloat(formData.amount) <= 0) {
        throw new Error('Please enter a valid amount');
      }

      await new Promise((resolve) => setTimeout(resolve, 2000));

      const newTransaction = {
        id: Date.now().toString(),
        hash: `0x${Math.random().toString(16).substr(2, 64)}`,
        sender: wallet.address,
        receiver: formData.receiverAddress,
        amount: parseFloat(formData.amount),
        currencyFrom: formData.currencyFrom,
        currencyTo: formData.currencyTo,
        rate: exchangeRate,
        status: 'processing',
        date: new Date().toISOString(),
        gasFee: gasFee,
        platformFee: platformFee,
      };

      onTransactionCreated(newTransaction);

      setSuccess(true);
      setFormData({
        amount: '',
        currencyFrom: 'USD',
        currencyTo: 'EUR',
        receiverAddress: '',
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Send Money</h2>
        <p className="text-gray-600">
          Fast, secure, and low-cost cross-border transfers
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">From Currency</span>
            </label>
            <select
              name="currencyFrom"
              value={formData.currencyFrom}
              onChange={handleInputChange}
              className="select select-bordered w-full"
            >
              {SUPPORTED_CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.flag} {currency.name} ({currency.symbol})
                </option>
              ))}
            </select>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">To Currency</span>
            </label>
            <select
              name="currencyTo"
              value={formData.currencyTo}
              onChange={handleInputChange}
              className="select select-bordered w-full"
            >
              {SUPPORTED_CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.flag} {currency.name} ({currency.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Amount</span>
          </label>
          <div className="relative">
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className="input input-bordered w-full text-2xl"
              required
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              {SUPPORTED_CURRENCIES.find((c) => c.code === formData.currencyFrom)
                ?.symbol || '$'}
            </div>
          </div>
        </div>

        {formData.amount && (
          <div className="card bg-blue-50 border-2 border-blue-200">
            <div className="card-body p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-blue-900">Exchange Rate</span>
                <div className="flex items-center gap-2">
                  <span className="text-blue-700">
                    1 {formData.currencyFrom} = {exchangeRate.toFixed(4)}{' '}
                    {formData.currencyTo}
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs btn-circle btn-ghost"
                    title="Refresh rate"
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-2xl font-bold text-blue-900">
                <span>Recipient Gets</span>
                <span>
                  {convertedAmount.toFixed(2)}{' '}
                  {SUPPORTED_CURRENCIES.find((c) => c.code === formData.currencyTo)
                    ?.symbol}
                </span>
              </div>

              <div className="divider my-2"></div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-700">
                  <span>Platform Fee ({PLATFORM_FEE_PERCENTAGE}%)</span>
                  <span>{platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Gas Fee (est.)</span>
                  <span>{gasFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-blue-900 pt-2 border-t">
                  <span>Total Cost</span>
                  <span>{totalCost.toFixed(2)} {formData.currencyFrom}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Receiver Wallet Address</span>
          </label>
          <div className="join w-full">
            <input
              type="text"
              name="receiverAddress"
              value={formData.receiverAddress}
              onChange={handleInputChange}
              placeholder="0x..."
              className="input input-bordered join-item flex-1"
              required
            />
            <button
              type="button"
              onClick={generateQRCode}
              className="btn join-item btn-square"
              title="Generate QR Code"
            >
              <QrCode className="w-5 h-5" />
            </button>
          </div>
        </div>

        {showQR && qrCode && (
          <div className="card bg-base-100 border-2">
            <div className="card-body items-center">
              <h3 className="font-bold">Payment QR Code</h3>
              <img src={qrCode} alt="Payment QR Code" className="w-48 h-48" />
              <button
                type="button"
                onClick={() => setShowQR(false)}
                className="btn btn-sm btn-ghost"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            <CheckCircle className="w-5 h-5" />
            <span>Transaction submitted successfully!</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !wallet}
          className="btn btn-primary btn-lg w-full gap-2"
        >
          {loading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Send Money
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
