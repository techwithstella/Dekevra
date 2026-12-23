import { Routes, Route } from "react-router-dom";

import MainLayout from "./Layouts/MainLayout";

// Main Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";

// Individual Service Pages
import HospitalityConsultancy from "./Pages/Services/HospitalityConsultancy";
import GeneralContracts from "./Pages/Services/GeneralContracts";
import Construction from "./Pages/Services/Construction";
import Agriculture from "./Pages/Services/Agriculture";
import CarSales from "./Pages/Services/CarSales";
import CarRentals from "./Pages/Services/CarRentals";

// 404 Page
const PageNotFound = () => {
  return (
    <section className="min-h-[50vh] flex flex-col items-center justify-center px-5 text-center">
      <h1 className="text-4xl font-bold text-[#003B70]">
        404
      </h1>

      <p className="mt-3 text-gray-600">
        Sorry, the page you are looking for does not exist.
      </p>
    </section>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        {/* Main Pages */}
        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="services" element={<Services />} />

        {/* Hospitality Consultancy */}
        <Route
          path="services/hospitality-consultancy"
          element={<HospitalityConsultancy />}
        />

        {/* General Contracts */}
        <Route
          path="services/general-contracts"
          element={<GeneralContracts />}
        />

        {/* General Contracts Subcategories */}
        <Route
          path="services/general-contracts/construction"
          element={<Construction />}
        />

        <Route
          path="services/general-contracts/agriculture"
          element={<Agriculture />}
        />

        {/* Automobile Services */}
        <Route
          path="services/car-sales"
          element={<CarSales />}
        />

        <Route
          path="services/car-rentals"
          element={<CarRentals />}
        />

        {/* Other Pages */}
        <Route path="projects" element={<Projects />} />

        <Route path="contact" element={<Contact />} />

        {/* 404 Page */}
        <Route path="*" element={<PageNotFound />} />

      </Route>
    </Routes>
  );
};

export default AppRoutes;