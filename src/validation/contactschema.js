import * as yup from "yup";

export const contactSchema = yup.object().shape({
  name: yup.string().required("Name is required").min(8, "Name must be at least 8 characters"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup
    .string()
    .matches(/^\d+$/, "Phone must be a number")
    .required("Phone is required"),
});
