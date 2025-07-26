import React from "react";
import { UseFormRegister, FieldErrors } from "react-hook-form";
import InputField from "./InputField.tsx";
import { FormData } from "./UserForm.tsx";

type Props = {
  title: string;
  isPermanent?: boolean;
  sameAsResidential?: boolean;
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
};

const AddressFields: React.FC<Props> = ({
  title,
  isPermanent,
  sameAsResidential,
  register,
  errors,
}) => (
  <div>
    <h6 className="font-semibold mb-2">{title}</h6>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField
        label="Street 1"
        required={!sameAsResidential}
        register={register(isPermanent ? "permStreet1" : "resStreet1", {
          required: !sameAsResidential,
        })}
        placeholder="e.g. 123 Main St"
        disabled={isPermanent && sameAsResidential}
        error={errors[isPermanent ? "permStreet1" : "resStreet1"]}
      />
      <InputField
        label="Street 2"
        required={!sameAsResidential}
        register={register(isPermanent ? "permStreet2" : "resStreet2", {
          required: !sameAsResidential,
        })}
        placeholder="e.g. Apt 4B"
        disabled={isPermanent && sameAsResidential}
        error={errors[isPermanent ? "permStreet2" : "resStreet2"]}
      />
    </div>
  </div>
);

export default AddressFields;
