import { ErrorMessage, Field, useField } from "formik";

interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps {
  name: string;
  label: string;
  options: Option[];
  placeholder?: string;
  required?: boolean;
}

export default function SelectInputField({
  name,
  label,
  options,
  placeholder = "Select an option",
  required,
}: SelectFieldProps) {
  const [field, meta] = useField(name);
  const hasError = meta.touched && meta.error;
  return (
    <div className="relative z-0 w-full mb-5 group">
      <Field
        as="select"
        id={name}
        name={name}
        className={`block py-2.5 px-2 w-full text-sm text-gray-900 
          bg-transparent border-2  appearance-none
          focus:outline-none focus:ring-0 focus:border-green-600 peer ${
            hasError ? "border-red-500" : "border-gray-300"
          }`}
      >
        <option value="" disabled hidden>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Field>

      <label
        htmlFor={name}
        className={`absolute left-2.5 bg-white px-1 text-sm duration-300 transform 
          -translate-y-6 scale-75 top-3 z-10 origin-[0] 
          peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
          peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-green-600 ${
            hasError ? "text-red-500" : "text-gray-500"
          }`}
      >
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>

      <ErrorMessage
        name={name}
        component="div"
        className="mt-1 text-xs text-red-500"
      />
    </div>
  );
}
