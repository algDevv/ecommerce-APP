import { Link, Outlet } from "react-router";
import NavBarAuth from '../components/NavBarAuth';

const AuthLayout = () => {
  return (
    <div>
      <header className="w-full bg-[#e8ddd0] border-b border-[#166534]/10 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <Link
            to="/"
            className="text-2xl font-bold text-[#166534] hover:text-[#14532d] transition-all duration-300 hover:scale-105"
          >
            GreenRoots
          </Link>
          <NavBarAuth />
        </div>
      </header>
      <div> header de mes main AuthLayout</div>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
