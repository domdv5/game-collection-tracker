import { searchGames, getPopularGames } from "../../gameServiceCRUD.js";

export const resolvers = {
  Query: {
    searchGames: async (_, { input }) => {
      return await searchGames(input);
    },
    getPopularGames: async (_, { input }) => {
      return await getPopularGames(input);
    },
  },
};
