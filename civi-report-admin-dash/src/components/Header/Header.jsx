import { Link, useNavigate } from "react-router-dom";
import { FaBars } from "react-icons/fa";

function Header({ user, onToggleSidebar }) {
  const navigate = useNavigate();
  // const userEmail = user?.email || "user@example.com";
  // const avatarInitial = userEmail.charAt(0).toUpperCase();
  // const displayName = userEmail.split("@")[0];

  const backHome = () => navigate("/overview");

  return (
    <div className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200 shadow-sm px-4 sm:px-6 py-2 flex justify-between items-center">
      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            console.log("Hamburger clicked");
            onToggleSidebar();
          }}
          className="lg:hidden text-gray-600 hover:text-violet-600 -mt-1"
        >
          <FaBars size={20} />
        </button>
        <h2
          className="font-bold text-lg sm:text-xl text-gray-800 cursor-pointer"
          onClick={backHome}
        >
          Admin Dashboard
        </h2>
      </div>

      {/* Right: Profile */}
      <Link
        to="/profile"
        className="flex items-center gap-2 hover:bg-gray-100 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg transition"
      >
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-rose-600 flex items-center justify-center text-white font-bold">
          A
        </div>
        <span className="hidden sm:inline text-gray-700 font-medium truncate max-w-[100px]">
          Admin
        </span>
      </Link>
    </div>
  );
}

export default Header;
