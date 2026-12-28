import { Outlet, Link } from "react-router";

export default function MainLayout() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> <Link to="/login">Log in</Link> <Link to="/register">Register</Link>
      </nav>
      <Outlet />
    </>
  );
}