import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLogin } from "../hooks/useLogin.js";
import { ApiError } from "../api/client.js";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import PasswordInput from "../components/ui/PasswordInput.jsx";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    login.mutate(
      { email, password },
      { onSuccess: () => navigate("/") }
    );
  }

  function fieldError(name) {
    return login.error?.details?.find((d) => d.field === name)?.message;
  }

  let formError = null;
  if (login.error) {
    if (!(login.error instanceof ApiError)) {
      formError = "Can't reach the server. Check your connection and try again.";
    } else if (!login.error.details) {
      formError = login.error.message;
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden bg-bg-inverse text-text-inverse lg:block">
        {/* the left panel's content comes in a later task */}
      </aside>

      <main className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[400px]">
          <p className="font-mono text-xs text-text-secondary">MANIFEST / ACCOUNT ACCESS</p>
          <h1 className="mt-2 text-[28px] leading-9 font-semibold tracking-tight">Sign in</h1>
          <p className="mt-2 text-[15px] leading-6 text-text-secondary">
            Your delivery ledger, all in one place.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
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
            <PasswordInput
              id="password"
              label="Password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={fieldError("password")}
            />

            {formError && (
              <p role="alert" className="text-[13px] leading-5 text-danger">
                {formError}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={login.isPending}>
              {login.isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-[13px] leading-5">
            <Link to="/register" className="hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}