import { Link, useNavigate } from "react-router-dom";
import { isAuthenticated, logout } from "../auth/auth";

import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png"; // use any sample logo

export default function Navbar() {
  const navigate = useNavigate();
  const authed = isAuthenticated();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="w-full h-14 border-b flex items-center justify-between px-6">
      {/* Left: Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="w-45 h-35 p-4" />
      </Link>

      {/* Right: Auth actions */}
      <div className="flex items-center gap-4">
        {!authed ? (
          <>
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Sign up</Button>
            </Link>
          </>
        ) : (
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        )}
      </div>
    </nav>
  );
}
