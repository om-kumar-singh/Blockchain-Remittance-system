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
    if (event.httpMethod === 'POST') {
      const transaction = JSON.parse(event.body);

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({
          success: true,
          transaction: {
            ...transaction,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            status: 'pending',
          },
        }),
      };
    }

    if (event.httpMethod === 'GET') {
      const { address } = event.queryStringParameters || {};

      const mockTransactions = [
        {
          id: '1',
          hash: '0x1234567890abcdef',
          sender: address || '0xAbC123456789',
          receiver: '0xDeF987654321',
          amount: 500,
          currencyFrom: 'USD',
          currencyTo: 'EUR',
          rate: 0.92,
          status: 'completed',
          timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
          gasFee: 2.5,
          platformFee: 2.5,
        },
        {
          id: '2',
          hash: '0xabcdefghijklmnop',
          sender: address || '0xAbC123456789',
          receiver: '0x9876543210ABC',
          amount: 1000,
          currencyFrom: 'USD',
          currencyTo: 'GBP',
          rate: 0.79,
          status: 'completed',
          timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
          gasFee: 3.2,
          platformFee: 5.0,
        },
      ];

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          transactions: mockTransactions,
          total: mockTransactions.length,
        }),
      };
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({
        error: 'Method not allowed',
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Failed to process request',
        message: error.message,
      }),
    };
  }
};
