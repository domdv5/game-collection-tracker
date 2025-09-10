import { useState, useEffect } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useQuery } from "@apollo/client";
import { SEARCH_GAMES } from "../../../../graphql/game-service/queries.js";
import useFetchData from "../../hooks/useFetchData.js";
import styles from "../../css/GameSearch.module.css";
import {
  GameCards,
  ErrorMessage,
  GameNotFound,
  InfiniteScroll,
} from "../index.js";

const GameSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const {
    allGames,
    setAllGames,
    data,
    loadMore,
    loading,
    error,
    currentPage,
    setCurrentPage,
    loadingMore,
  } = useFetchData(SEARCH_GAMES, searchQuery, "searchGames");

  const handleSearch = () => {
    if (searchInput.trim()) {
      setSearchQuery(searchInput.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleOnChange = (e) => {
    setSearchInput(e.target.value);
  };

  useEffect(() => {
    if (data?.searchGames?.games) {
      setAllGames(data.searchGames.games);
      setCurrentPage(1);
    }
  }, [data]);

  return (
    <Box className={styles.gameSearchContainer}>
      <Box className={styles.searchBox}>
        <TextField
          fullWidth
          label="Buscar juegos..."
          value={searchInput}
          onChange={handleOnChange}
          onKeyPress={handleKeyPress}
          variant="outlined"
          className={styles.searchField}
        />
        <Button
          variant="contained"
          onClick={handleSearch}
          disabled={loading}
          className={`${styles.searchButton} ${
            loading ? styles.loadingButton : ""
          }`}
        >
          {loading ? "Buscando..." : "Buscar"}
        </Button>
      </Box>

      <ErrorMessage {...{ error, styles }} />

      <InfiniteScroll
        {...{
          allGames,
          data,
          loadMore,
          fieldName: "searchGames",
          loadingMore,
        }}
      />

      <GameNotFound {...{ searchQuery, data, styles }} />
    </Box>
  );
};

export default GameSearch;
