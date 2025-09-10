import { ApolloServer } from "@apollo/server";
import { ApolloGateway, IntrospectAndCompose } from "@apollo/gateway";
import { startStandaloneServer } from "@apollo/server/standalone";

const gateway = new ApolloGateway({
  supergraphSdl: new IntrospectAndCompose({
    subgraphs: [
      { name: "auth", url: "http://localhost:4001/graphql" },
      { name: "games", url: "http://localhost:4002/graphql" },
      // { name: 'games', url: 'http://localhost:4003/graphql' },
      // { name: 'library', url: 'http://localhost:4004/graphql' }
    ],
  }),
});

const server = new ApolloServer({
  gateway,
  cors: {
    origin: ["http://localhost:5173"],
    credentials: true,
  },
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Gateway ready at ${url}`);
