import MainNavbar from "./mainNavbar";
import MainFooter from "./mainFooter";
import { Outlet } from "react-router-dom";

const mainlayout = () => {
  return (
    <div>
      <MainNavbar />
      <Outlet></Outlet>
      <MainFooter />
    </div>
  );
};

export default mainlayout;
