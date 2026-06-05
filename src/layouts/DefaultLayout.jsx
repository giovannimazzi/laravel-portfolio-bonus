import { NavLink, Link, Outlet } from "react-router-dom";

export default function DefaultLayout() {
  return (
    <div className="vh-100 p-3">
      <Link to="/" className="text-decoration-none">
        <h1 className="text-primary">🃏GM-Portfolio</h1>
      </Link>
      <hr />
      <div className="container-fluid">
        <Outlet />
        {/* qui è dove andranno a finire le pagine/componenti wrappate da questo layout */}
      </div>
    </div>
  );
}
