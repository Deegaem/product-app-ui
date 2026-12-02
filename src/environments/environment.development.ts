export const environment = {
    production: false,
    apiUrl: 'https://product-app.ch', // Change to http://localhost:xxxx/products if running local API
    auth0: {
        domain: '://auth0.com',
        clientId: 'HZFXs5CuWfAfTWZ4qF2givF42CpWQEiK',
        audience: 'https://product-app.ch',
        allowedApiUri: 'https://product-app.ch*',
    },
};

