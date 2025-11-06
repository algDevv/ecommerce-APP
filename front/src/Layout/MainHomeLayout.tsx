import { Outlet } from "react-router";
import NavBar from "../components/Navbar";
import FooterMain from "../components/FooterMain";




const MainHomeLayout = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <header>
        <NavBar />
      </header>
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <FooterMain />
    </div>
  );
};
export default MainHomeLayout;
