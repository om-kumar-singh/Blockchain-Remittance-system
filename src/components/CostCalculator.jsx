import { useState } from 'react';
import { Calculator, TrendingDown, DollarSign, Clock, Award } from 'lucide-react';
import { COMPARISON_SERVICES, SUPPORTED_CURRENCIES } from '../utils/constants';

export default function CostCalculator() {
  const [amount, setAmount] = useState(1000);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');

  const calculateCosts = () => {
    return COMPARISON_SERVICES.map((service) => {
      const fee = (amount * service.fee) / 100;
      const exchangeMarkup = service.name === 'GlobalSend' ? 0 : (amount * 2) / 100;
      const totalCost = amount + fee + exchangeMarkup;
      const receivedAmount = amount - fee - exchangeMarkup;

      return {
        ...service,
        fee: fee.toFixed(2),
        exchangeMarkup: exchangeMarkup.toFixed(2),
        totalCost: totalCost.toFixed(2),
        receivedAmount: receivedAmount.toFixed(2),
      };
    });
  };

  const costs = calculateCosts();
  const globalSendCost = costs.find((c) => c.name === 'GlobalSend');
  const savings = costs
    .filter((c) => c.name !== 'GlobalSend')
    .map((c) => parseFloat(c.totalCost) - parseFloat(globalSendCost.totalCost));

  const avgSavings = (savings.reduce((a, b) => a + b, 0) / savings.length).toFixed(2);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Cost Comparison Calculator</h2>
        <p className="text-gray-600">
          See how much you save with GlobalSend vs traditional services
        </p>
      </div>

      <div className="card bg-gradient-to-br from-green-500 to-blue-500 text-white">
        <div className="card-body">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-8 h-8" />
            <div>
              <h3 className="text-2xl font-bold">Average Savings</h3>
              <p className="opacity-90">With GlobalSend vs Traditional Services</p>
            </div>
          </div>
          <div className="text-5xl font-bold">${avgSavings}</div>
          <p className="text-lg opacity-90">per ${amount} transfer</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Amount</span>
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="input input-bordered w-full pl-10"
              min="0"
              step="100"
            />
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">From</span>
          </label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="select select-bordered w-full"
          >
            {SUPPORTED_CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">To</span>
          </label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="select select-bordered w-full"
          >
            {SUPPORTED_CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {costs.map((service, index) => {
          const isGlobalSend = service.name === 'GlobalSend';
          const savingsAmount = isGlobalSend
            ? 0
            : parseFloat(service.totalCost) - parseFloat(globalSendCost.totalCost);

          return (
            <div
              key={service.name}
              className={`card border-2 ${
                isGlobalSend
                  ? 'bg-green-50 border-green-500'
                  : 'bg-base-100 border-gray-200'
              }`}
            >
              <div className="card-body">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`badge ${
                          isGlobalSend ? 'badge-success' : 'badge-neutral'
                        } badge-lg`}
                      >
                        #{index + 1}
                      </div>
                      <h3 className="text-xl font-bold">{service.name}</h3>
                      {isGlobalSend && (
                        <span className="badge badge-success gap-1">
                          <TrendingDown className="w-3 h-3" />
                          Best Rate
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Transfer Fee</p>
                        <p className="font-semibold text-lg">
                          ${service.fee} ({service.fee}%)
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600">Exchange Rate</p>
                        <p className="font-semibold text-lg">{service.exchangeRate}</p>
                      </div>

                      <div>
                        <p className="text-gray-600">Speed</p>
                        <p className="font-semibold text-lg flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {service.speed}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600">Recipient Gets</p>
                        <p className="font-semibold text-lg text-green-600">
                          ${service.receivedAmount}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="md:text-right">
                    <div className="text-sm text-gray-600 mb-1">Total Cost</div>
                    <div
                      className={`text-3xl font-bold ${
                        isGlobalSend ? 'text-green-600' : 'text-gray-800'
                      }`}
                    >
                      ${service.totalCost}
                    </div>
                    {!isGlobalSend && (
                      <div className="text-sm text-red-600 font-semibold mt-2">
                        +${savingsAmount.toFixed(2)} more
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card bg-blue-50 border-2 border-blue-200">
        <div className="card-body">
          <h3 className="font-bold text-lg text-blue-900 mb-3">Why Choose GlobalSend?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-500 rounded-lg flex-shrink-0">
                <TrendingDown className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-blue-900">Lowest Fees</p>
                <p className="text-blue-700">
                  Only 0.5% platform fee compared to 1.5-5% from competitors
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-500 rounded-lg flex-shrink-0">
                <Clock className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-blue-900">Fastest Speed</p>
                <p className="text-blue-700">
                  10-30 minutes vs 1-3 days for traditional services
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-500 rounded-lg flex-shrink-0">
                <DollarSign className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-blue-900">Real Exchange Rates</p>
                <p className="text-blue-700">
                  No hidden markups on exchange rates like traditional banks
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-500 rounded-lg flex-shrink-0">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-blue-900">Transparent Pricing</p>
                <p className="text-blue-700">
                  See all fees upfront with no surprises or hidden charges
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
