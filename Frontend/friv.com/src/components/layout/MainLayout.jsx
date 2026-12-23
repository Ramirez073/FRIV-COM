import { Outlet } from "react-router";
import NavBar from "./Navbar";
import Container from "../ui/Container";

export default function MainLayout() {
  return (
    <>
      <NavBar />
      <Container>
        <Outlet />
      </Container>
    </>
  );
}
