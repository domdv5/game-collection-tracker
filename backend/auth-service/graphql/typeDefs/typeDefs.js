import { gql } from "graphql-tag";

/**
 * GraphQL type definitions for the authentication service.
 *
 * Defines the federated schema for user authentication including:
 * - Usuario entity with federation key on id field
 * - Input types for user registration, login, and Google authentication
 * - LoginResponse type containing user data and JWT token
 * - Query for retrieving current authenticated user
 * - Mutations for user registration, login, and Google OAuth authentication
 *
 * @constant {string} typeDefs - Apollo Federation v2.0 compatible GraphQL schema
 */
export const typeDefs = gql`
  extend schema
    @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

  type Usuario @key(fields: "id") {
    id: ID!
    username: String!
    email: String!
  }

  input UserInput {
    username: String!
    email: String!
    password: String!
  }

  input UserInputLogin {
    username: String!
    password: String!
  }

  input GoogleAuthInput {
    token: String!
  }

  type LoginResponse {
    usuario: Usuario
    token: String
  }

  type Query {
    me: Usuario
  }

  type Mutation {
    registerUser(input: UserInput!): Usuario
    loginUser(input: UserInputLogin!): LoginResponse
    googleAuth(input: GoogleAuthInput!): LoginResponse
  }
`;
