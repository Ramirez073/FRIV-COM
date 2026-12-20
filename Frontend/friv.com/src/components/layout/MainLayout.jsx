import { Outlet } from "react-router";
import NavBar from "./Navbar";

export default function MainLayout(props) {
  const { nombre } = props;
  return (
    <>
      <NavBar nombre={nombre} />
      <Outlet />
    </>
  );
}
