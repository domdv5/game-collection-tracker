import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import Notification from "../../../components/Notification.jsx";
import {
  initialValues,
  validationSchema,
} from "../../../schemas/loginFormSchema.js";
import styles from "../css/login.module.css";
import { LOGIN_USER, GOOGLE_AUTH } from "../../../graphql/auth/mutations.js";
import { useMutation } from "@apollo/client";

const LoginForm = () => {
  const [loginUser, { data, loading, error }] = useMutation(LOGIN_USER);
  const [googleAuth] = useMutation(GOOGLE_AUTH);
  const navigate = useNavigate();
  const [notification, setNotification] = useState({ type: "", text: "" });
  const [open, setOpen] = useState(false);

  const handleSubmit = async (values) => {
    try {
      await loginUser({ variables: { input: { ...values } } });
    } catch (error) {
      const errorMessage = error.graphQLErrors[0].message;
      setNotification({ type: "error", text: errorMessage });
      setOpen(true);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const { data } = await googleAuth({
        variables: {
          input: {
            token: credentialResponse.credential,
          },
        },
      });

      localStorage.setItem("token", data.googleAuth.token);
      localStorage.setItem("userData", JSON.stringify(data.googleAuth.usuario));

      navigate("/home");
    } catch (error) {
      console.error("Error en autenticación con Google:", error);
    }
  };

  useEffect(() => {
    if (data && data.loginUser && !loading) {
      const { token, usuario } = data.loginUser;
      localStorage.setItem("token", token);
      localStorage.setItem("userData", JSON.stringify(usuario));
      navigate("/home");
    }
  }, [data, navigate]);

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <h2>Iniciar Sesión</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isValid, dirty, isSubmitting }) => (
            <Form>
              <Field name="username" type="username" placeholder="Usuario" />
              <ErrorMessage
                name="username"
                component="div"
                style={{ color: "red" }}
              />

              <Field name="password" type="password" placeholder="Contraseña" />
              <ErrorMessage
                name="password"
                component="div"
                style={{ color: "red" }}
              />

              <button
                type="submit"
                disabled={!isValid || !dirty || isSubmitting}
              >
                Ingresar
              </button>
            </Form>
          )}
        </Formik>

        <div className={styles.separator}>o</div>

        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => console.log("Error en login con Google")}
          useOneTap
          shape="circle"
          text="signin_with"
          locale="es"
        />

        <p className={styles.registerText}>
          ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
        </p>

        <Notification {...{ open, setOpen, notification }} />
      </div>
    </div>
  );
};

export default LoginForm;
