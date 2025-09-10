import * as Yup from 'yup';

export const initialValues = {
    username: '',
    password: ''
};

export const validationSchema = Yup.object({
    username: Yup.string()
        .required('Campo requerido'),
    password: Yup.string()
        .required('Campo requerido')
});
