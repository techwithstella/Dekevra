import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import WhatsAppButton from "../Components/WhatsappButton";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#EAF3FC]">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <WhatsAppButton />
    </div>
  );
};

export default MainLayout;