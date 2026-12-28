import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useRegister } from "../hooks/useRegister.js";
import { useLogin } from "../hooks/useLogin.js";
import { ApiError } from "../api/client.js";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";
import PasswordStrength from "../components/auth/PasswordStrength.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const register = useRegister();
  const login = useLogin();
  const navigate = useNavigate();

  const pending = register.isPending || login.isPending;

  function handleSubmit(event) {
    event.preventDefault();
    register.mutate(
      { name, email, password },
      {
        onSuccess: () =>
          login.mutate({ email, password }, { onSuccess: () => navigate("/") }),
      }
    );
  }

  function fieldError(field) {
    const detail = register.error?.details?.find((d) => d.field === field)?.message;
    if (detail) return detail;
    if (field === "email" && register.error?.status === 409) return register.error.message;
    return undefined;
  }

  const error = register.error ?? login.error;
  let formError = null;
  if (error) {
    if (!(error instanceof ApiError)) {
      formError = "Can't reach the server. Check your connection and try again.";
    } else if (!error.details && error.status !== 409) {
      formError = error.message;
    }
  }

  return (
    <AuthLayout>
      <p className="font-mono text-xs text-text-secondary">MANIFEST / NEW ACCOUNT</p>
      <h1 className="mt-2 text-[28px] leading-9 font-semibold tracking-tight">
        Create your account
      </h1>
      <p className="mt-2 text-[15px] leading-6 text-text-secondary">
        A clear record of every delivery.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
        <Input
          id="name"
          label="Full name"
          placeholder="Your full name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={fieldError("name")}
        />
        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldError("email")}
        />
        <div>
          <PasswordInput
            id="password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldError("password")}
          />
          <PasswordStrength password={password} />
        </div>

        {formError && (
          <p role="alert" className="text-[13px] leading-5 text-danger">
            {formError}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] leading-5 text-text-secondary">
        Already have an account?{" "}
        <Link to="/login" className="text-text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}