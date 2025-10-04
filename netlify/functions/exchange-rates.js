exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  try {
    const mockRates = {
      'USD/EUR': 0.92,
      'USD/GBP': 0.79,
      'USD/JPY': 149.5,
      'USD/ETH': 0.00045,
      'EUR/USD': 1.09,
      'EUR/GBP': 0.86,
      'EUR/JPY': 162.5,
      'EUR/ETH': 0.00049,
      'GBP/USD': 1.27,
      'GBP/EUR': 1.16,
      'GBP/JPY': 188.7,
      'GBP/ETH': 0.00057,
      'JPY/USD': 0.0067,
      'JPY/EUR': 0.0062,
      'JPY/GBP': 0.0053,
      'JPY/ETH': 0.0000030,
      'ETH/USD': 2222.22,
      'ETH/EUR': 2041.18,
      'ETH/GBP': 1754.39,
      'ETH/JPY': 332222.22,
    };

    const { from, to } = event.queryStringParameters || {};

    if (from && to) {
      const pair = `${from}/${to}`;
      const rate = mockRates[pair];

      if (rate) {
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            pair,
            rate,
            timestamp: new Date().toISOString(),
          }),
        };
      } else {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({
            error: 'Currency pair not found',
          }),
        };
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        rates: mockRates,
        timestamp: new Date().toISOString(),
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Failed to fetch exchange rates',
        message: error.message,
      }),
    };
  }
};
