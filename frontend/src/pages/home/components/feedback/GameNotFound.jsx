import {
    Typography,
    Box,
} from "@mui/material";

const GameNotFound = ({ searchQuery, data, styles }) => {
    return (
        <>
            {searchQuery && data?.searchGames?.games?.length === 0 && (
                <Box className={styles.emptyState}>
                    <Typography variant="h6" className={styles.emptyStateIcon}>
                        🎮
                    </Typography>
                    <Typography variant="h6">No se encontraron juegos</Typography>
                    <Typography variant="body2">
                        Intenta con otros términos de búsqueda
                    </Typography>
                </Box>
            )}
        </>
    )
}

export default GameNotFound
