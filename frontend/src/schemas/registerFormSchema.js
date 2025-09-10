import * as Yup from "yup";

export const initialValues = {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
};

export const validationSchema = Yup.object({
    username: Yup.string().min(3).required("Campo obligatorio"),
    email: Yup.string().email("Correo inválido").required("Campo obligatorio"),
    password: Yup.string().min(6, "Mínimo 6 caracteres").required("Campo obligatorio"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Las contraseñas no coinciden")
        .required("Confirma tu contraseña"),
});
