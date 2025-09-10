import {
  TextField,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Rating,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import {
  Add,
  Favorite,
  FavoriteBorder,
  MoreVert,
  PlaylistAdd,
  Star,
  Check,
  Schedule,
  Remove,
} from "@mui/icons-material";
import styles from "../../css/GameSearch.module.css";

const GameCardsItems = ({ data }) => {
  return (
    <>
      <Grid container spacing={3} className={styles.gamesGrid}>
        {data?.map((game) => (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2} key={game.id}>
            <Card className={styles.gameCard}>
              <Box className={styles.cardImageContainer}>
                <CardMedia
                  component="img"
                  height="200"
                  image={game.background_image || "/placeholder-game.jpg"}
                  alt={game.name}
                  className={styles.gameCardMedia}
                />

                {/* Overlay con botones */}
                <Box className={styles.cardOverlay}>
                  <Box className={styles.topActions}>
                    <Tooltip title="Añadir a favoritos" arrow>
                      <IconButton
                        className={styles.favoriteButton}
                        size="small"
                      >
                        <FavoriteBorder />
                      </IconButton>
                    </Tooltip>
                  </Box>

                  <Box className={styles.bottomActions}>
                    <Button
                      variant="contained"
                      startIcon={<Add />}
                      className={styles.addToLibraryButton}
                      size="small"
                      fullWidth
                    >
                      Añadir a Biblioteca
                    </Button>
                  </Box>
                </Box>
              </Box>

              <CardContent className={styles.gameCardContent}>
                <Typography
                  gutterBottom
                  variant="h6"
                  component="h2"
                  className={styles.gameTitle}
                >
                  {game.name}
                </Typography>

                <Box className={styles.ratingContainer}>
                  <Rating
                    value={game.rating || 0}
                    max={5}
                    precision={0.1}
                    readOnly
                    size="small"
                  />
                  <Typography variant="body2" className={styles.ratingText}>
                    ({game.rating})
                  </Typography>
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  className={styles.releaseDate}
                >
                  Lanzado: {game.released || "No disponible"}
                </Typography>

                <Box className={styles.genresContainer}>
                  {game.genres?.slice(0, 2).map((genre) => (
                    <Chip
                      key={genre.id}
                      label={genre.name}
                      size="small"
                      variant="outlined"
                      className={styles.genreChip}
                    />
                  ))}
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  className={styles.gameDescription}
                >
                  {game.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default GameCardsItems;
