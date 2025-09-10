import { useState } from "react";
import { LibraryBooks, Favorite, Star, PlayArrow } from "@mui/icons-material";
import { GameBanner, StatsCards, GameTabs } from "./components";
import { Header, Footer } from "../../components/index";

const Home = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Datos de ejemplo para las estadísticas
  const stats = [
    {
      label: "Juegos en Biblioteca",
      value: "42",
      icon: <LibraryBooks />,
      color: "#1976d2",
    },
    {
      label: "Juegos Completados",
      value: "28",
      icon: <Star />,
      color: "#388e3c",
    },
    {
      label: "Horas Jugadas",
      value: "156",
      icon: <PlayArrow />,
      color: "#f57c00",
    },
    {
      label: "Juegos Favoritos",
      value: "12",
      icon: <Favorite />,
      color: "#d32f2f",
    },
  ];

  return (
    <>
      {/* Header */}
      <Header />

      {/* Banner section */}
      <GameBanner />

      {/* Stats Cards */}
      <StatsCards {...{ stats }} />

      {/* Main Content */}
      <GameTabs {...{ handleTabChange, tabValue }} />

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;
