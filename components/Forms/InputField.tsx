import { ErrorMessage, Field, useField } from "formik";

interface InputFieldProps {
  name: string;
  type?: string;
  label: string;
  required?: boolean;
}

export default function InputField({
  name,
  type = "text",
  label,
  required,
}: InputFieldProps) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [field, meta] = useField(name);
  const hasError = meta.touched && meta.error;
  return (
    <div className="relative z-0 w-full mb-5 group">
      <Field
        id={name}
        name={name}
        type={type}
        placeholder=" "
        className={`block py-2.5 px-2 w-full text-sm text-gray-900 
          bg-transparent border-2 appearance-none 
          focus:outline-none focus:ring-0 focus:border-green-600 peer ${
            hasError ? "border-red-500" : "border-gray-300"
          }`}
      />
      <label
        htmlFor={name}
        className="absolute left-2.5 bg-white text-sm text-gray-500 duration-300 transform 
          -translate-y-6 scale-75 top-3 z-10 origin-[0] 
          peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
          peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-green-600"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <ErrorMessage
        name={name}
        component="div"
        className="mt-1 text-xs text-red-500"
      />
    </div>
  );
}
