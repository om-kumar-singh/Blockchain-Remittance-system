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
    const mockGasPrices = {
      slow: {
        gwei: 25,
        estimatedTime: '5-10 min',
        usdCost: 1.8,
      },
      standard: {
        gwei: 35,
        estimatedTime: '2-5 min',
        usdCost: 2.5,
      },
      fast: {
        gwei: 50,
        estimatedTime: '30 sec - 2 min',
        usdCost: 3.6,
      },
    };

    const { speed } = event.queryStringParameters || {};

    if (speed && mockGasPrices[speed]) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          speed,
          ...mockGasPrices[speed],
          timestamp: new Date().toISOString(),
        }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        gasPrices: mockGasPrices,
        timestamp: new Date().toISOString(),
        network: 'Ethereum Mainnet',
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Failed to estimate gas fees',
        message: error.message,
      }),
    };
  }
};
