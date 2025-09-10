import {
  userRegister,
  loginUser,
  googleAuthLogin,
} from "../../authServiceCRUD.js";

/**
 * GraphQL resolvers object containing mutation resolvers for user authentication operations.
 *
 * @type {Object}
 * @property {Object} Mutation - Contains all mutation resolver functions
 * @property {Function} Mutation.registrarUsuario - Resolver for user registration
 * @param {Object} _ - Parent object (unused)
 * @param {Object} args - Arguments object
 * @param {Object} args.input - User registration input data
 * @returns {Promise<Object>} Promise resolving to user registration result
 *
 * @property {Function} Mutation.ingresarUsuario - Resolver for user login
 * @param {Object} _ - Parent object (unused)
 * @param {Object} args - Arguments object
 * @param {Object} args.input - User login input data
 * @returns {Promise<Object>} Promise resolving to user login result
 *
 * @property {Function} Mutation.googleAuth - Resolver for Google authentication
 * @param {Object} _ - Parent object (unused)
 * @param {Object} args - Arguments object
 * @param {Object} args.input - Google authentication input data
 * @returns {Promise<Object>} Promise resolving to Google authentication result
 */
export const resolvers = {
  Mutation: {
    registerUser: async (_, { input }) => {
      return await userRegister(input);
    },

    loginUser: async (_, { input }) => {
      return await loginUser(input);
    },

    googleAuth: async (_, { input }) => {
      return await googleAuthLogin(input);
    },
  },
};
