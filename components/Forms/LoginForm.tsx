"use client";

import { useLogin } from "@/hooks/useLogin";
import { loginSchema } from "@/utils/validation";
import { AxiosError } from "axios";
import { Form, Formik } from "formik";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../ui/Button";
import InputField from "./InputField";

export default function LoginForm() {
  const loginMutation = useLogin();
  const [apiError, setApiError] = useState<string | null>(null);

  return (
    <Formik
      initialValues={{
        username: "",
        password: "",
      }}
      validationSchema={loginSchema}
      onSubmit={(values, { resetForm, setSubmitting }) => {
        setApiError(null);
        loginMutation.mutate(values, {
          onSuccess: () => {
            resetForm();
            alert("Login successful");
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
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-4 p-6 bg-white shadow-md rounded-xl w-full max-w-md">
          <h2 className=" text-3xl font-semibold text-center ">Sign In</h2>
          <span className="text-sm text-gray-500 text-center">
            Fill in the fields below to sign in into your account
          </span>
          {apiError && (
            <div className="text-red-600 text-sm bg-red-50 p-2 rounded-md text-center">
              {apiError}
            </div>
          )}

          <InputField name="username" label="Username" />
          <InputField name="password" label="Password" type="password" />

          <Button
            type="submit"
            disabled={isSubmitting || loginMutation.isPending}
            className="w-full bg-green-600 py-2 cursor-pointer text-white hover:bg-green-700  disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loginMutation.isPending ? "Signing in..." : "Sign in"}
          </Button>
          <p className="text-sm text-gray-500 text-center">
            Do not have an account?
            <Link href="/signup" className="text-green-600  hover:underline">
              Sign up
            </Link>
          </p>
        </Form>
      )}
    </Formik>
  );
}
