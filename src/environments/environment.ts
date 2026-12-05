// src/environments/environment.development.ts
export const environment = {
    production: false,
    apiUrl: 'https://www.product-app.ch/api/products',
    auth0: {
        domain: 'dev-nqemxynrkqrqikki.us.auth0.com', // Must NOT be empty or include https://
        clientId: 'HZFXs5CuWfAfTWZ4qF2givF42CpWQEiK',
        audience: 'https://www.product-app.ch/', // Check Auth0 Dashboard -> APIs -> Identifier (with or without www)
        allowedApiUri: 'https://www.product-app.ch*',
    },
};


