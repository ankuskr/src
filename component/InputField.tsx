import React from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type Props = {
  label: string;
  required?: boolean;
  placeholder?: string;
  disabled?: boolean;
  error?: FieldError;
  register: UseFormRegisterReturn;
};

const InputField: React.FC<Props> = ({
  label,
  required,
  placeholder,
  disabled,
  error,
  register,
}) => {
  return (
    <div>
      <label className="block font-medium">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        {...register}
        placeholder={placeholder}
        disabled={disabled}
        className="mt-1 block w-full border border-gray-300 rounded p-2"
      />
      {error && <p className="text-red-500 text-sm">Required</p>}
    </div>
  );
};

export default InputField;
