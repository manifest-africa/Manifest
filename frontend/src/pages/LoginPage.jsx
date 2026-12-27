import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export default function LoginPage() {
  return (
    <main className="mx-auto mt-16 max-w-[400px] px-4">
      <p className="font-mono text-xs text-text-secondary">MANIFEST / ACCOUNT ACCESS</p>
      <h1 className="mt-2 text-[28px] leading-9 font-semibold tracking-tight">Sign in</h1>
      <p className="mt-2 text-[15px] leading-6 text-text-secondary">
        Your delivery ledger, all in one place.
      </p>

      <form className="mt-8 space-y-6">
        <Input id="email" label="Email" type="email" placeholder="you@company.com" />
        <Input id="password" label="Password" type="password" placeholder="Enter your password" />
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
    </main>
  );
}