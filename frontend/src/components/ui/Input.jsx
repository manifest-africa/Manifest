export default function Input({ id, label, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="/* ... */">{label}</label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        className={`/* ... */ ${error ? "border-danger" : "border-border-strong"}`}
        {...props}
      />
      {error && <p role="alert" className="/* ... */">{error}</p>}
    </div>
  );
}