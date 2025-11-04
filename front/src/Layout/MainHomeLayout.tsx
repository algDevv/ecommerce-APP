import { Outlet } from "react-router";

const MainHomeLayout = () => {
  return (
    <>
      <div> header de MainHomeLayout</div>
      <Outlet />
    </>
  );
};

export default MainHomeLayout;
