// React y hooks
import { useEffect } from "react";

// Librerías de terceros
import { useMutation } from "@apollo/client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";

// GraphQL
import { REGISTER_USER } from "../../../graphql/auth/mutations.js";

// Stores/Context
import useNotificationStore from "../../../store/notificationStore.js";

// Componentes internos
import Notification from "../../../components/Notification.jsx";

// Formularios y validaciones
import {
  initialValues,
  validationSchema,
} from "../../../schemas/registerFormSchema.js";

// Estilos
import styles from "../css/RegisterForm.module.css";

const Register = () => {
  const [registerUser, { data, loading, error }] = useMutation(REGISTER_USER);
  const navigate = useNavigate();

  const { setOpen, setNotification } = useNotificationStore();

  const handleSubmit = async (values) => {
    try {
      await registerUser({
        variables: { input: { ...values, confirmPassword: undefined } },
      });
    } catch (error) {
      const errorMessage = error.graphQLErrors[0].message;
      setNotification({ type: "error", text: errorMessage });
      setOpen(true);
    }
  };

  useEffect(() => {
    if (data && data.registerUser && !loading) {
      setOpen(true);
      setTimeout(() => {
        navigate("/");
      }, 2000);
      setNotification({
        type: "success",
        text: "Registro exitoso. Redirigiendo...",
      });
    }
  }, [data, loading]);

  return (
    <div className={styles.container}>
      <div className={styles.registerBox}>
        <h2>Registro</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isValid, dirty, isSubmitting }) => (
            <Form>
              <Field name="username" placeholder="Nombre de usuario" />
              <ErrorMessage
                name="username"
                component="div"
                style={{ color: "red" }}
              />

              <Field
                name="email"
                type="email"
                placeholder="Correo electrónico"
              />
              <ErrorMessage
                name="email"
                component="div"
                style={{ color: "red" }}
              />

              <Field name="password" type="password" placeholder="Contraseña" />
              <ErrorMessage
                name="password"
                component="div"
                style={{ color: "red" }}
              />

              <Field
                name="confirmPassword"
                type="password"
                placeholder="Repetir contraseña"
              />
              <ErrorMessage
                name="confirmPassword"
                component="div"
                style={{ color: "red" }}
              />

              <button
                type="submit"
                disabled={!isValid || !dirty || isSubmitting}
              >
                Registrarse
              </button>
            </Form>
          )}
        </Formik>
        <Notification />
      </div>
    </div>
  );
};

export default Register;
