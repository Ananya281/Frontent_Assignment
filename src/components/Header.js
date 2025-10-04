import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className="top">
      <Link to="/addresses" className="brand">My Addresses</Link>
      {pathname !== "/form" && !pathname.startsWith("/form/") && (
        <Link to="/form" className="btn">+ Add Address</Link>
      )}
    </header>
  );
}
