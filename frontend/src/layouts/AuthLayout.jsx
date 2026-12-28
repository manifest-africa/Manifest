import LedgerPanel from "../components/auth/LedgerPanel.jsx";

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <LedgerPanel />
      <main className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[400px]">
          {children}
        </div>
      </main>
    </div>
  );
}