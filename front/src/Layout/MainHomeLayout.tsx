import { Link, Outlet } from "react-router";
import NavBar from "../components/NavBar";



const MainHomeLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="w-full bg-[#e8ddd0] border-b border-[#166534]/10 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <Link
            to="/"
            className="text-2xl font-bold text-[#166534] hover:text-[#14532d] transition-all duration-300 hover:scale-105"
          >
            GreenRoots
          </Link>
          <NavBar />
        </div>
      </header>
      <main className="pt-navbar">
        <Outlet />
      </main>
    </div>
  );
};
export default MainHomeLayout;
