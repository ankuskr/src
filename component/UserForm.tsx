import React, { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import InputField from "./InputField.tsx";
import Checkbox from "./Checkbox.tsx";
import FormButtons from "./FormButtons.tsx";
import AddressFields from "./AddressFields.tsx";

export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  dob: string;
  resStreet1: string;
  resStreet2: string;
  sameAsResidential: boolean;
  permStreet1?: string;
  permStreet2?: string;
};

const STORAGE_KEY = "userFormState";

const UserForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isValid },
  } = useForm<FormData>({
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      dob: "",
      resStreet1: "",
      resStreet2: "",
      sameAsResidential: false,
      permStreet1: "",
      permStreet2: "",
    },
  });

  const sameAsResidential = watch("sameAsResidential");
  const resStreet1 = watch("resStreet1");
  const resStreet2 = watch("resStreet2");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      reset(JSON.parse(saved));
    }
  }, [reset]);

  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  useEffect(() => {
    if (sameAsResidential) {
      setValue("permStreet1", resStreet1);
      setValue("permStreet2", resStreet2);
    } else {
      setValue("permStreet1", "");
      setValue("permStreet2", "");
    }
  }, [sameAsResidential, resStreet1, resStreet2, setValue]);

  const validateAge = (value: string) => {
    if (!value) return false;
    const birth = new Date(value);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age >= 18;
  };

  const onSubmit: SubmitHandler<FormData> = (data) => {
    console.log("Form Submitted:", data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const handleReset = () => {
    reset();
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="flex justify-center p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-lg bg-white shadow rounded p-6 space-y-6"
      >
        {/* User Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="First Name"
            required
            placeholder="Enter your first name here..."
            register={register("firstName", { required: true })}
            error={errors.firstName}
          />
          <InputField
            label="Last Name"
            required
            placeholder="Enter your last name here..."
            register={register("lastName", { required: true })}
            error={errors.lastName}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="Email"
            required
            placeholder="ex. myname@example.com"
            register={register("email", {
              required: true,
              pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            })}
            error={errors.email}
          />
          <div>
            <label className="block font-medium">
              Date of Birth<span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register("dob", { required: true, validate: validateAge })}
              className="mt-1 block w-full border border-gray-300 rounded p-2"
            />
            <p className="text-gray-500 text-sm">
              (Min. age should be 18 Years)
            </p>
            {errors.dob && (
              <p className="text-red-500 text-sm">You must be at least 18</p>
            )}
          </div>
        </div>

        {/* Address Sections */}
        <AddressFields
          title="Residential Address"
          register={register}
          errors={errors}
        />
        <Checkbox
          label="Same as Residential Address"
          id="sameAsResidential"
          register={register("sameAsResidential")}
        />
        <AddressFields
          title="Permanent Address"
          isPermanent
          sameAsResidential={sameAsResidential}
          register={register}
          errors={errors}
        />

        <FormButtons isValid={isValid} onReset={handleReset} />
      </form>
    </div>
  );
};

export default UserForm;
