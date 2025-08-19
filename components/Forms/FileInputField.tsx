import { ErrorMessage, useField } from "formik";

interface FileInputFieldProps {
  name: string;
  label: string;
  required?: boolean;
}

export default function FileInputField({
  name,
  label,
  required,
}: FileInputFieldProps) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [field, meta, helpers] = useField(name);
  const { setValue } = helpers;
  const hasError = meta.touched && meta.error;

  return (
    <div className="relative z-0 w-full mb-5 group">
      <input
        id={name}
        name={name}
        type="file"
        onChange={(event) => {
          if (event.currentTarget.files && event.currentTarget.files[0]) {
            setValue(event.currentTarget.files[0]);
          } else {
            setValue(null);
          }
        }}
        className={`block w-full text-sm text-gray-900 border-2 py-2 px-2 cursor-pointer 
          focus:outline-none focus:border-green-600 
          ${hasError ? "border-red-500" : "border-gray-300"}`}
      />

      <label
        htmlFor={name}
        className="absolute left-2.5 bg-white text-sm text-gray-500 duration-300 transform 
          -translate-y-6 scale-75 top-3 z-10 origin-[0] 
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
