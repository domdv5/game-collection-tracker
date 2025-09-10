import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import useNotificationStore from "../store/notificationStore.js";

const Notification = () => {
  const { open, notification, setOpen } = useNotificationStore();
  const { type, text } = notification;
  return (
    <>
      <Snackbar
        open={open}
        autoHideDuration={1000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setOpen(false)} severity={type} variant="filled">
          {text}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Notification;
