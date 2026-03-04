import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function ProfileDropdown() {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-white font-medium"
      >
        {user.name} ⬇
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white shadow rounded p-2">
          <p className="text-gray-700 px-2 py-1">
            Role: {user.role}
          </p>
          <button
            onClick={handleLogout}
            className="w-full text-left px-2 py-1 text-red-500 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;