import { useMe } from "../hooks/useMe.js";

export default function HomePage() {
  const { data: user } = useMe();

  return (
    <main className="p-6">
      <h1 className="text-[28px] leading-9 font-semibold tracking-tight">Home</h1>
      <p className="mt-2 text-text-secondary">Signed in as {user?.email}</p>
    </main>
  );
}