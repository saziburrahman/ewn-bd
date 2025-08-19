interface SignupData {
  businessName: string;
  websiteUrl: string;
  district: string;
  city: string;
  postcode: string;
  address: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  role: string;
  nationalId: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

interface BusinessSignupData {
  businessName: string;
  websiteUrl: string;
  district: string;
  city: string;
  postcode: string;
  address: string;
  tradeLicence: File | null;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  role: string;
  nationalId: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}
