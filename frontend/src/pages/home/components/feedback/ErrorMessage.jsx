import { Typography } from "@mui/material";

const ErrorMessage = ({error, styles}) => {
  <>
    {error && (
      <Typography className={styles.errorMessage}>
        Error al buscar juegos: {error.message}
      </Typography>
    )}
  </>;
};

export default ErrorMessage;
