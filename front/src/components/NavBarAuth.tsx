//import { useState } from "react";
import { Link } from "react-router";

const NavBarAuth = () => {
  // const navigate = useNavigate();
  // const [isConnected, setIsConnected] = useState(true);

  // const handleLoginClick = () => {
  //   navigate("/auth/login");
  // };

  // const handleLogout = () => {
  //   setIsConnected(false);
  // };

  return (
    <nav className="z-50 bg-[#e8ddd0] border-b border-[#166534]/10 shadow-md">
      <div className="mx-auto px-8 py-4">
        <div className="flex items-center ">
          {/* Navigation */}
          <ul className="flex items-center gap-8">
            <li>
              <Link
                to="/"
                className="text-gray-700 font-medium hover:text-[#166534] transition-colors duration-300"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="text-gray-700 font-medium hover:text-[#166534] transition-colors duration-300"
              >
                Register
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBarAuth;
