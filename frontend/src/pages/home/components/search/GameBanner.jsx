import { Container, Typography, Box, Button, Stack } from "@mui/material";
import { Search, LibraryBooks } from "@mui/icons-material";
import styles from "../../css/GameBanner.module.css";

const GameBanner = () => {
  return (
    <>
      <Box className={styles.gameBanner}>
        <Container className={styles.container}>
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            className={styles.title}
          >
            🎮 Game Collection Tracker
          </Typography>
          <Typography variant="h5" className={styles.subtitle}>
            Descubre, organiza y rastrea tu colección de videojuegos favoritos
          </Typography>
          <Stack className={styles.buttonStack}>
            <Button
              variant="contained"
              size="large"
              className={styles.primaryButton}
              startIcon={<Search className={styles.buttonIcon} />}
            >
              Explorar Juegos
            </Button>
            <Button
              variant="outlined"
              size="large"
              className={styles.secondaryButton}
              startIcon={<LibraryBooks className={styles.buttonIcon} />}
            >
              Mi Biblioteca
            </Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
};

export default GameBanner;
