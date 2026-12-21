import { Routes, Route } from "react-router-dom";

import MainLayout from "./Layouts/MainLayout";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";

const PageNotFound = () => {
  return (
    <section className="min-h-[50vh] flex flex-col items-center justify-center px-5 text-center">
      <h1 className="text-4xl font-bold text-brand-900">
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

        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="services" element={<Services />} />

        <Route path="projects" element={<Projects />} />

        <Route path="contact" element={<Contact />} />

        <Route path="*" element={<PageNotFound />} />

      </Route>
    </Routes>
  );
};

export default AppRoutes;