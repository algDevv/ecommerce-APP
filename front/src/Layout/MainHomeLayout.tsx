import { Outlet } from "react-router";
import NavBar from "../components/Navbar";
import FooterMain from "../components/FooterMain";




const MainHomeLayout = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
        <NavBar />
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <FooterMain />
    </div>
  );
};
export default MainHomeLayout;
