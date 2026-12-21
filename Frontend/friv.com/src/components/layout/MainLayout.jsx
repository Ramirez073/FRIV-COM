import { Outlet } from "react-router";
import NavBar from "./Navbar";

export default function MainLayout() {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
  );
}
