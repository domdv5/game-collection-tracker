import { gql } from "graphql-tag";

export const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

  type Game @key(fields: "id") {
    id: ID!
    name: String!
    rating: Float
    background_image: String
    released: String
    genres: [Genre!]!
    platforms: [PlatformConnection!]!
  }

  type PlatformConnection {
    platform: Platform!
  }

  type Platform {
    id: ID!
    name: String!
  }

  type Genre {
    id: ID!
    name: String!
  }

  type GameSearchResult {
    games: [Game!]!
    count: Int!
    next: Int
    previous: Int
  }

  input GameSearchInput {
    query: String!
    page: Int
    pageSize: Int
  }

  input PopularGamesInput {
    query: String
    page: Int
    pageSize: Int
  }

  type Query {
    searchGames(input: GameSearchInput!): GameSearchResult!
    getPopularGames(input: PopularGamesInput): GameSearchResult!
  }
`;
