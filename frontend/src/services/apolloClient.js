import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from '@apollo/client';

const authLink = new ApolloLink((operation, forward) => {
    // Obtener el token del localStorage
    const token = localStorage.getItem('token');

    // Añadir el token al encabezado de la solicitud si existe
    operation.setContext({
        headers: {
            authorization: token ? `Bearer ${token}` : ''
        }
    });

    return forward(operation);
});

const httpLink = new HttpLink({
    uri: 'http://localhost:4000/graphql'
});

const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache()
});

export default client;