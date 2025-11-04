import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div>
      <div> header de mes main AuthLayout</div>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
