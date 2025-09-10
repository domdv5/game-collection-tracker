import { gql } from "@apollo/client";

export const SEARCH_GAMES = gql`
  query SearchGames($input: GameSearchInput!) {
    searchGames(input: $input) {
      games {
        id
        name
        rating
        background_image
        released
        genres {
          id
          name
        }
        platforms {
          platform {
            id
            name
          }
        }
      }
      count
      next
      previous
    }
  }
`;

export const GET_GAME_DETAILS = gql`
  query GetGameDetails($input: GameDetailsInput!) {
    getGameDetails(input: $input) {
      id
      rawgId
      name
      description
      rating
      ratingTop
      backgroundImage
      website
      released
      metacritic
      playtime
      screenshots
      genres {
        id
        name
      }
      platforms {
        platform {
          id
          name
        }
      }
      developers {
        id
        name
      }
      publishers {
        id
        name
      }
    }
  }
`;

export const GET_POPULAR_GAMES = gql`
  query GetPopularGames($input: PopularGamesInput) {
    getPopularGames(input: $input) {
      games {
        id
        name
        rating
        background_image
        released
        genres {
          id
          name
        }
      }
      count
      next
      previous
    }
  }
`;

export const GET_GENRES = gql`
  query GetGenres {
    getGenres {
      id
      name
      slug
      gamesCount
    }
  }
`;
