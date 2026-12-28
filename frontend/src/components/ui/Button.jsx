export default function Button({ children, type = "button", className = "", ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex h-11 items-center justify-center rounded-sm bg-accent px-4 text-[15px] font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}