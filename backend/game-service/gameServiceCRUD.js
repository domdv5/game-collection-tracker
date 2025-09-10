import { searchGamesRAWG, popularGamesRAWG } from "./providers/rawgProvider.js";

export const searchGames = async ({ query, page = 1, pageSize = 12 }) => {
  const rawgData = await searchGamesRAWG(query, page, pageSize);

  const result = {
    games:
      rawgData.results?.map((game) => ({
        id: game.id.toString(),
        name: game.name,
        rating: game.rating,
        background_image: game.background_image,
        released: game.released,
        genres: game.genres || [],
        platforms: game.platforms || [],
      })) || [],
    count: rawgData.count || 0,
    next: rawgData.next ? page + 1 : null,
    previous: rawgData.previous ? page - 1 : null,
  };

  return result;
};

export const getPopularGames = async ({ page = 1, pageSize = 12 }) => {
  const rawgData = await popularGamesRAWG(page, pageSize);

  const result = {
    games:
      rawgData.results?.map((game) => ({
        id: game.id.toString(),
        name: game.name,
        rating: game.rating,
        background_image: game.background_image,
        released: game.released,
        genres: game.genres || [],
        platforms: game.platforms || [],
      })) || [],
    count: rawgData.count || 0,
    next: rawgData.next ? page + 1 : null,
    previous: rawgData.previous ? page - 1 : null,
  };

  return result;
};
