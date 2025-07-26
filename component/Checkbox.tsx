import React from "react";
import { UseFormRegisterReturn } from "react-hook-form";

type Props = {
  register: UseFormRegisterReturn;
  label: string;
  id: string;
};

const Checkbox: React.FC<Props> = ({ register, label, id }) => (
  <div className="flex items-center">
    <input
      type="checkbox"
      {...register}
      id={id}
      className="h-4 w-4 text-blue-600"
    />
    <label htmlFor={id} className="ml-2">
      {label}
    </label>
  </div>
);

export default Checkbox;
