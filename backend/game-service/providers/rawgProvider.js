import dotenv from "dotenv";

dotenv.config();

export const searchGamesRAWG = async (query, page, pageSize) => {
  try {
    const response = await fetch(
      `https://api.rawg.io/api/games?search=${query}&page=${page}&page_size=${pageSize}&search_precise=true&search_exact=true&exclude_additions=true&key=${process.env.RAWG_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`Error en la petición:   ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    return {
      results: [],
      count: 0,
      next: null,
      previous: null,
    };
  }
};

export const popularGamesRAWG = async (page, pageSize) => {
  try {
    const response = await fetch(
      `https://api.rawg.io/api/games?&page=${page}&page_size=${pageSize}&search_precise=true&search_exact=true&ordering=-rating&exclude_additions=true&key=${process.env.RAWG_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`Error en la petición:   ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    return {
      results: [],
      count: 0,
      next: null,
      previous: null,
    };
  }
};
