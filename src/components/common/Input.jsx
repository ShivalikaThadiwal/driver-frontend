/**
 * ---------------------------------------------------------
 * Component: Input
 * Project: Ambulance Dispatch System
 *
 * Description:
 * Reusable input field used across
 * authentication and dashboard forms.
 * ---------------------------------------------------------
 */

const Input = ({
  type = "text",
  placeholder,
  value,
  onChange,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all focus:border-blue-600"
    />
  );
};

export default Input;