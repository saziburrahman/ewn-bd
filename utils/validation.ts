import * as Yup from "yup";

export const loginSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

export const businessInfoSchema = Yup.object({
  businessName: Yup.string()
    .min(2, "Business name must be at least 2 characters")
    .max(100, "Business name must be less than 100 characters")
    .required("Business name is required"),
  websiteUrl: Yup.string().url("Enter a valid URL"),
  district: Yup.string().required("District is required"),
  city: Yup.string().required("City is required"),

  postcode: Yup.string()
    .matches(/^[0-9]{4}$/, "Postcode must be exactly 4 digits")
    .required("Postcode is required"),

  address: Yup.string()
    .min(5, "Address must be at least 5 characters")
    .required("Address is required"),
});

export const contactPersonSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  phone: Yup.string()
    .matches(/^\d{10}$/, "Please enter a valid 10-digit phone number")
    .required("Phone number is required"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  role: Yup.string().required("Role is required"),
  nationalId: Yup.string().required("National ID is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Confirm password is required"),
  agreeTerms: Yup.boolean()
    .oneOf([true], "You must agree to terms and conditions")
    .required("You must agree to terms and conditions"),
});

export const businessSignupSchema = Yup.object().shape({
  businessName: Yup.string()
    .min(2, "Business name must be at least 2 characters")
    .max(100, "Business name must be less than 100 characters")
    .required("Business name is required"),

  websiteUrl: Yup.string()
    .url("Enter a valid URL")
    .required("Website URL is required"),

  district: Yup.string().required("District is required"),
  city: Yup.string().required("City is required"),

  postcode: Yup.string()
    .matches(/^[0-9]{4}$/, "Postcode must be exactly 4 digits")
    .required("Postcode is required"),

  address: Yup.string()
    .min(5, "Address must be at least 5 characters")
    .required("Address is required"),

  firstName: Yup.string()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),

  lastName: Yup.string()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),

  phone: Yup.string()
    .matches(
      /^(?:\+8801|01)[3-9]\d{8}$/,
      "Enter a valid Bangladeshi phone number"
    )
    .required("Phone number is required"),

  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  role: Yup.string().required("Role is required"),

  tradeLicence: Yup.mixed<File>()
    .required("Trade licence is required")
    .test("fileSize", "File size is too large (max 2MB)", (value) => {
      if (!value) return false;
      if (Array.isArray(value)) value = value[0];
      return value.size <= 2 * 1024 * 1024;
    })
    .test("fileType", "Only PDF, JPG, JPEG, PNG allowed", (value) => {
      if (!value) return false;
      if (Array.isArray(value)) value = value[0];
      return ["application/pdf", "image/jpeg", "image/png"].includes(
        value.type
      );
    }),
});
