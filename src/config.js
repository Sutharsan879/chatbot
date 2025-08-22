import { NhostClient } from '@nhost/nhost-js';
import { createApolloClient } from '@nhost/apollo';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

// Replace with your ACTUAL values
const NHOST_SUBDOMAIN = 'localhost';
const NHOST_REGION = 'us-east-1';
const BACKEND_URL = `https://deqytfuwgymnotvohzmo.hasura.ap-south-1.nhost.run/v1/graphql`;

console.log('Nhost Configuration:', {
  subdomain: NHOST_SUBDOMAIN,
  region: NHOST_REGION,
  backendUrl: BACKEND_URL
});

let nhost;
try {
  nhost = new NhostClient({
    subdomain: NHOST_SUBDOMAIN,
    region: NHOST_REGION
  });
  console.log('✅ Nhost client initialized successfully');
} catch (error) {
  console.error('❌ Nhost client initialization failed:', error);
  // Create a minimal nhost-like object for fallback
  nhost = {
    auth: {
      getSession: () => Promise.resolve(null),
      isAuthenticated: async () => false
    }
  };
}

// Create Apollo client with better error handling
let apolloClient;
try {
  apolloClient = createApolloClient({ nhost });
  console.log('✅ Apollo client created successfully');
} catch (error) {
  console.error('❌ Apollo client creation failed, using fallback:', error);
  // Fallback Apollo client
  apolloClient = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      uri: { BACKEND_URL },
      headers: {
        'Content-Type': 'application/json',
      }
    })
  });
}

export { nhost, apolloClient };