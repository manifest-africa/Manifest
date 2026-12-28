import { passwordStrength } from "../../utils/passwordStrength.js";

export default function PasswordStrength({ password }) {
  const score = passwordStrength(password);

  return (
    <div className="mt-2">
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`h-1 flex-1 rounded-full ${n <= score ? "bg-accent" : "bg-border-default"}`}
          />
        ))}
      </div>
      <p className="mt-2 text-[13px] leading-5 text-text-secondary">At least 8 characters</p>
    </div>
  );
}