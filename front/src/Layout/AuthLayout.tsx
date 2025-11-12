import { Outlet } from "react-router";
import NavBarAuth from '../components/NavBarAuth';
import FooterMain from "../components/FooterMain";

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <header>
        <NavBarAuth />
      </header>
      <main className="my-10">
        <Outlet />
      </main>
      <FooterMain />
    </div>
  );
};

export default AuthLayout;
