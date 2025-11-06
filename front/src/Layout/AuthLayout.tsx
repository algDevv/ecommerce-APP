import { Link, Outlet } from "react-router";
import NavBarAuth from '../components/NavBarAuth';

const AuthLayout = () => {
  return (
    <div>
      <header>
        <NavBarAuth />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
