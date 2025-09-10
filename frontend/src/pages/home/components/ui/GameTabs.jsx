import { useEffect } from "react";
import {
  Container,
  Typography,
  Tabs,
  Tab,
  Box,
  Paper,
  Chip,
} from "@mui/material";

import {
  SportsEsports,
  TrendingUp,
  LibraryBooks,
  Search,
} from "@mui/icons-material";

import { GameCardsItems, GameSearch, InfiniteScroll } from "../index.js";
import useFetchData from "../../hooks/useFetchData.js";
import { GET_POPULAR_GAMES } from "../../../../graphql/game-service/queries.js";
import styles from "../../css/GameTabs.module.css";

const GameTabs = ({ handleTabChange, tabValue }) => {
  const {
    allGames,
    setAllGames,
    data,
    loadMore,
    loading,
    error,
    currentPage,
    setCurrentPage,
  } = useFetchData(GET_POPULAR_GAMES, null, "getPopularGames", false);

  useEffect(() => {
    if (data?.getPopularGames?.games) {
      setAllGames(data.getPopularGames.games);
      setCurrentPage(1);
    }
  }, [data]);

  return (
    <>
      <Container className={styles.tabsContainer}>
        <Paper elevation={4} className={styles.mainPaper}>
          {/* Header con título y tabs */}
          <Box className={styles.headerBox}>
            <Typography
              variant="h4"
              component="h2"
              className={styles.headerTitle}
            >
              ¿Qué quieres hacer hoy?
            </Typography>

            <Box className={styles.tabsWrapper}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                className={styles.customTabs}
              >
                <Tab
                  label="Buscar Juegos"
                  icon={<Search />}
                  iconPosition="start"
                />
                <Tab
                  label="Populares"
                  icon={<TrendingUp />}
                  iconPosition="start"
                />
                <Tab
                  label="Mi Biblioteca"
                  icon={<LibraryBooks />}
                  iconPosition="start"
                />
              </Tabs>
            </Box>
          </Box>

          {/* Content Area */}
          <Box className={styles.contentArea}>
            {tabValue === 0 && (
              <Box className={`${styles.tabPanel} ${styles.searchPanel}`}>
                <GameSearch />
              </Box>
            )}

            {tabValue === 1 && (
              <Box className={`${styles.tabPanel} ${styles.emptyState}`}>
                <InfiniteScroll
                  {...{
                    allGames,
                    data,
                    loadMore,
                    styles,
                    fieldName: "getPopularGames",
                  }}
                />
              </Box>
            )}

            {tabValue === 2 && (
              <Box className={`${styles.tabPanel} ${styles.emptyState}`}>
                <LibraryBooks className={styles.emptyStateIcon} />
                <Typography
                  variant="h5"
                  gutterBottom
                  className={styles.emptyStateTitle}
                >
                  Tu Biblioteca Personal
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  className={styles.emptyStateDescription}
                >
                  Aquí podrás ver y gestionar todos tus juegos guardados
                </Typography>
                <Chip
                  label="Próximamente"
                  color="secondary"
                  variant="outlined"
                  className={`${styles.statusChip} ${styles.comingSoonChip}`}
                />
              </Box>
            )}
          </Box>
        </Paper>
      </Container>
    </>
  );
};

export default GameTabs;
