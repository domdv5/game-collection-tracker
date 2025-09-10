import { AppBar, Toolbar, Typography } from "@mui/material";

const Header = () => {
  return (
    <AppBar
      position="static"
      sx={{
        background: "linear-gradient(90deg, #1a1a2e 0%, #16213e 100%)",
        width: "100%",
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Mi Biblioteca Gamer 🎮
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
