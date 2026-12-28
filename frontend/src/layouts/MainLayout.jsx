import { Outlet, Link } from "react-router";
import { useLogout } from "../hooks/useLogout.js";
import Button from "../components/ui/Button.jsx";

export default function MainLayout() {
  const logout = useLogout();

  return (
    <>
      <nav className="flex items-center justify-between border-b border-border-default px-6 py-3">
        <Link to="/" className="text-[15px] font-medium">
          Home
        </Link>
        <Button onClick={() => logout.mutate()} disabled={logout.isPending}>
          Log out
        </Button>
      </nav>
      <Outlet />
    </>
  );
}