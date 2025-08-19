"use client";

import FileInputField from "@/components/Forms/FileInputField";
import InputField from "@/components/Forms/InputField";
import PhoneInputField from "@/components/Forms/PhoneInputField";
import SelectInputField from "@/components/Forms/SelectedInputField";
import { Button } from "@/components/ui/Button";
import { useBusinessSignup } from "@/hooks/useSignup";
import { businessSignupSchema, contactPersonSchema } from "@/utils/validation";
import { AxiosError } from "axios";
import { ErrorMessage, Field, Form, Formik } from "formik";
import Link from "next/link";
import { useState } from "react";

const fullSchema = businessSignupSchema.concat(contactPersonSchema);

export default function BusinessSignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [apiError, setApiError] = useState<string | null>(null);
  const signupMutation = useBusinessSignup();

  const initialValues: BusinessSignupData = {
    businessName: "",
    websiteUrl: "",
    district: "",
    city: "",
    postcode: "",
    address: "",
    tradeLicence: null,
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    role: "",
    nationalId: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  };

  const roleOptions = [
    { value: "", label: "NONE" },
    { value: "admin", label: "Admin" },
    { value: "systemuser", label: "System User" },
    { value: "superadmin", label: "Super Admin" },
  ];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleNext = async (validateForm: () => Promise<any>) => {
    const errors = await validateForm();
    const step1Fields = [
      "businessName",
      "websiteUrl",
      "district",
      "city",
      "postcode",
      "address",
      "tradeLicence",
    ];
    const step1Errors = Object.keys(errors).filter((key) =>
      step1Fields.includes(key)
    );
    if (step1Errors.length === 0) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-gray-100 min-h-[calc(100vh-8rem)]">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-semibold text-center mb-2">
          Let&apos;s Get Started With
        </h2>
        <p className="text-center text-gray-600 font-medium mb-6">Business</p>
        <p className="text-center text-sm text-gray-500 mb-8">
          Please provide the following informations
        </p>
        {apiError && (
          <div className="text-red-600 text-sm bg-red-50 p-2 rounded-md text-center mb-5">
            {apiError}
          </div>
        )}

        <div className="flex justify-center items-center gap-12 mb-10">
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full ${
                currentStep === 1
                  ? "bg-green-700 text-white"
                  : "bg-green-700 text-white"
              }`}
            >
              1
            </div>
            <p className="text-sm mt-2 font-medium text-gray-900">
              Business Info
            </p>
          </div>
          <div
            className={`flex-1 h-0.5 ${
              currentStep === 2 ? "bg-green-700" : "bg-gray-300"
            } mt-[-24px]`}
          ></div>
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full ${
                currentStep === 2
                  ? "bg-green-700 text-white"
                  : "border border-gray-400 text-gray-500"
              }`}
            >
              2
            </div>
            <p
              className={`text-sm mt-2 font-medium ${
                currentStep === 2 ? "text-gray-900" : "text-gray-500"
              }`}
            >
              Contact Person Info
            </p>
          </div>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={
            currentStep === 1 ? businessSignupSchema : fullSchema
          }
          onSubmit={(values, { resetForm, setSubmitting }) => {
            setApiError(null);

            signupMutation.mutate(values, {
              onSuccess: () => {
                resetForm();
                alert("Signup successful");
              },
              onError: (error: unknown) => {
                let message = "Something went wrong";

                if (error instanceof AxiosError) {
                  message = error.response?.data?.message ?? message;
                } else if (error instanceof Error) {
                  message = error.message;
                }

                setApiError(message);
                setSubmitting(false);
              },
              onSettled: () => {
                setSubmitting(false);
              },
            });
          }}
        >
          {({ validateForm, isSubmitting: formikSubmitting }) => (
            <Form>
              {currentStep === 1 && (
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      name="businessName"
                      label="Business Name"
                      required
                    />
                    <InputField
                      name="websiteUrl"
                      label="Website or Social Media URL"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FileInputField
                      name="tradeLicence"
                      label="Trade Licence"
                      required
                    />
                    <InputField
                      name="district"
                      label="District / State"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField name="city" label="City / Town" required />
                    <InputField
                      name="postcode"
                      label="Postcode / Zipcode"
                      required
                    />
                  </div>
                  <InputField name="address" label="Address" required />
                  <div className="flex justify-between mt-6 gap-4">
                    <Button
                      type="button"
                      className="w-1/2 bg-white px-4 py-2 text-green-700 border border-green-700 hover:bg-green-100 transition disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Back
                    </Button>
                    <Button
                      type="button"
                      onClick={() => handleNext(validateForm)}
                      className="w-1/2 bg-green-700 hover:bg-green-800 text-white cursor-pointer"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField name="firstName" label="First Name" required />
                    <InputField name="lastName" label="Last Name" required />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <PhoneInputField name="phone" label="Phone" required />
                    <InputField
                      name="email"
                      label="Email"
                      type="email"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SelectInputField
                      name="role"
                      label="Role"
                      placeholder="Select role"
                      options={roleOptions}
                      required
                    />
                    <InputField
                      name="nationalId"
                      label="National ID Number"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      name="password"
                      label="Password"
                      type="password"
                      required
                    />
                    <InputField
                      name="confirmPassword"
                      label="Confirm Password"
                      type="password"
                      required
                    />
                  </div>
                  <div className="flex items-start gap-2">
                    <Field type="checkbox" name="agreeTerms" className="mt-1" />
                    <label className="text-sm text-gray-700">
                      I agree with DAK Express{" "}
                      <Link href="#" className="text-green-700 hover:underline">
                        terms & conditions
                      </Link>
                    </label>
                  </div>
                  <ErrorMessage
                    name="agreeTerms"
                    component="span"
                    className="text-red-500 text-xs"
                  />
                  <div className="flex mt-6 gap-4">
                    <Button
                      type="button"
                      onClick={handleBack}
                      className="w-1/2 bg-white text-green-700 border border-green-700 hover:bg-green-100 transition cursor-pointer"
                    >
                      BACK
                    </Button>
                    <Button
                      type="submit"
                      disabled={formikSubmitting}
                      className="w-1/2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 disabled:opacity-50 cursor-pointer"
                    >
                      {formikSubmitting ? "SUBMITTING..." : "SUBMIT"}
                    </Button>
                  </div>
                </div>
              )}

              <p className="text-sm text-gray-500 text-center mt-6">
                Already have an account?{" "}
                <Link href="/" className="text-green-700 hover:underline">
                  Sign In
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
