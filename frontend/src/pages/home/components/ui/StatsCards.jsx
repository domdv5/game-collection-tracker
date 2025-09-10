import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";
import styles from "../../css/StatsCards.module.css";

const StatsCards = ({ stats }) => {
  return (
    <>
      <Container className={styles.statsContainer}>
        <Grid container spacing={3} className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card elevation={0} className={styles.statCard}>
                <CardContent className={styles.statCardContent}>
                  <Avatar
                    className={styles.statAvatar}
                    style={{ backgroundColor: stat.color }}
                  >
                    {stat.icon}
                  </Avatar>
                  <Typography
                    variant="h3"
                    component="div"
                    className={styles.statValue}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" className={styles.statLabel}>
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
};

export default StatsCards;
