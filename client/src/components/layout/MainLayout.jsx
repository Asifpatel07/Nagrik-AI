import { Outlet } from "react-router-dom";

import Navbar from "../homepage/Navbar";
import Footer from "../homepage/Footer"; // adjust path
import NotFound from "../../pages/NotFound";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;