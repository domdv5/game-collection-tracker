import { Box, Typography } from "@mui/material";
import styles from "../../css/GameSearch.module.css";

const GamesFound = ({ data, counter }) => {
  return (
    <>
      {data && (
        <Box className={styles.resultsContainer}>
          <Typography variant="h6" className={styles.resultsTitle}>
            Encontrados: {counter} juegos
          </Typography>
        </Box>
      )}
    </>
  );
};

export default GamesFound;
