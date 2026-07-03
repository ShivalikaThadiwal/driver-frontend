/**
 * ---------------------------------------------------------
 * Component: Button
 * Project: Ambulance Dispatch System
 *
 * Description:
 * Reusable button component used across
 * the entire Driver Frontend.
 * ---------------------------------------------------------
 */

const Button = ({
  title,
  type = "button",
  onClick,
  disabled = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400 ${className}`}
    >
      {title}
    </button>
  );
};

export default Button;