import { ErrorMessage, Field } from "formik";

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
  return (
    <div className="relative z-0 w-full mb-5 group">
      <div className="flex">
        <div className="flex px-2 items-center bg-gray-50 border-2 border-r-0 border-gray-300 ">
          <span className="text-sm">🇧🇩</span>
          <span className="text-sm ml-2">+880</span>
        </div>

        <Field
          id={name}
          name={name}
          type="tel"
          className="block py-2.5 px-2 w-full text-sm text-gray-900 
            bg-transparent border-2 border-gray-300 border-l-0 appearance-none 
            focus:outline-none focus:ring-0 focus:border-green-600 peer"
        />

        <label
          htmlFor={name}
          className="absolute left-[5.5rem] text-sm text-gray-500 duration-300 transform 
            -translate-y-6 scale-75 top-3 z-10 origin-[0] bg-white px-1
            peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
            peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-green-600"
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
