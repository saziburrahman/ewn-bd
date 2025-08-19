import { ErrorMessage, Field, useField } from "formik";

interface PhoneInputProps {
  name: string;
  label: string;
  required?: boolean;
}

export default function PhoneInputField({
  name,
  label,
  required,
}: PhoneInputProps) {
  const [field, meta] = useField(name);
  const hasError = meta.touched && meta.error;
  return (
    <div className="relative  w-full mb-5 group">
      <div className="flex">
        <div
          className={`flex px-2 items-center bg-gray-200 border-2 border-r-0 ${
            hasError ? "border-red-500" : "border-gray-300"
          }`}
        >
          <span className="text-sm">+880</span>
        </div>

        <Field
          id={name}
          name={name}
          type="tel"
          className={`block py-2.5 px-2 w-full text-sm text-gray-900 
            bg-transparent border-2 border-l-0 appearance-none 
            focus:outline-none focus:ring-0 focus:border-green-600 peer ${
              hasError ? "border-red-500" : "border-gray-300"
            }`}
        />

        <label
          htmlFor={name}
          className={`absolute left-[3.5rem] text-sm duration-300 transform 
            -translate-y-6 scale-75 top-3 z-10 origin-[0] bg-white px-1
            peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
            peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-green-600 ${
              hasError ? "text-red-500" : "text-gray-500"
            }`}
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      </div>

      <ErrorMessage
        name={name}
        component="div"
        className="mt-1 text-xs text-red-500"
      />
    </div>
  );
}
