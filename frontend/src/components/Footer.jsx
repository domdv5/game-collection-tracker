import { Container, Typography, Box } from "@mui/material";

const Footer = () => {
  return (
    <>
      <Box
        sx={{
          bgcolor: "#1a1a2e",
          py: 4,
          textAlign: "center",
          borderTop: "1px solid #dee2e6",
          width: "100%",
        }}
      >
        <Container maxWidth={false} sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
          <Typography variant="body2" sx={{ color: "white" }}>
            Game Collection Tracker - Organiza tu pasión por los videojuegos 🎮
          </Typography>
        </Container>
      </Box>
    </>
  );
};

export default Footer;
