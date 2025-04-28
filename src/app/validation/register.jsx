import * as yup from "yup";

const registerSchema = yup.object().shape({
  name: yup.string().max(30).min(3).required("Full name is required"),
  email: yup.string().email().required("Email is required"),
  password: yup.string().min(8).required("Password is required"),
  role: yup
    .string()
    .oneOf(["admin", "student", "faculty"], "Invalid role")
    .required("Role is required"),
  adhaarNumber: yup
    .string()
    .matches(/^[0-9]{12}$/, "Adhaar number must be 12 digits")
    .required("Adhaar number is required"),
  address: yup.string().required("Address is required"),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone is required"),
  profilePicture: yup.string().required("Profile picture is required"),
});

export default registerSchema;
