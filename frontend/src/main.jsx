import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloProvider } from '@apollo/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import client from './services/apolloClient.js'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <ApolloProvider client={client}>
    <StrictMode>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT}>
      <App />
      </GoogleOAuthProvider>
    </StrictMode>
  </ApolloProvider>
)
