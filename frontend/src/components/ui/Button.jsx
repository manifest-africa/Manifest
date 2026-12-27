export default function Button({ children, type = "button", className = "", ...props }) {
  return (
    <button
      type={type}
      className={`/* your classes */ ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}