import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import CartIcon from "./CartIcon";
import ProfileDropdown from "./ProfileDropdown";

function Navbar() {

  const { user } = useContext(AuthContext);

  return (
    <nav className="bg-gray-900 px-6 py-4 flex justify-between items-center">

      <Link
        to="/customerhome"
        className="text-yellow-400 text-2xl font-bold"
      >
        MineCart 🛒
      </Link>

      <div className="flex items-center gap-6">

        <Link
          to="/customerhome"
          className="text-white hover:text-yellow-400"
        >
          Home
        </Link>

        {user && <CartIcon />}

        {!user ? (
          <>
            <Link to="/login" className="text-white">Login</Link>
            <Link to="/" className="text-white">Register</Link>
          </>
        ) : (
          <ProfileDropdown />
        )}

      </div>

    </nav>
  );
}

export default Navbar;