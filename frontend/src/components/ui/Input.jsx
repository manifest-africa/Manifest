export default function Input({ id, label, error, labelAction, ...props }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="text-[15px] leading-6 font-medium">
          {label}
        </label>
        {labelAction}
      </div>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        className={`h-11 w-full rounded-sm border bg-white px-3 text-[15px] placeholder:text-text-secondary focus:outline-2 focus:outline-accent ${
          error ? "border-danger" : "border-border-strong"
        }`}
        {...props}
      />
      {error && (
        <p role="alert" className="mt-2 text-[13px] leading-5 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}