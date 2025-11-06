import { Link, Outlet } from "react-router";
import NavBar from "../components/NavBar";



const MainHomeLayout = () => {
  return (
    <div>
      <header>
        <NavBar />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};
export default MainHomeLayout;
