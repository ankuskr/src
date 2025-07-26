import React from "react";

type Props = {
  isValid: boolean;
  onReset: () => void;
};

const FormButtons: React.FC<Props> = ({ isValid, onReset }) => (
  <div className="flex justify-end space-x-4 mt-4">
    <button
      type="button"
      onClick={onReset}
      className="px-6 py-2 border border-gray-400 rounded hover:bg-gray-100"
    >
      Reset
    </button>
    <button
      type="submit"
      disabled={!isValid}
      className="px-6 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
    >
      Submit
    </button>
  </div>
);

export default FormButtons;
