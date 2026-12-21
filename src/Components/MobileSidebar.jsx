
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  X,
  ChevronDown,
  ArrowUpRight,
  Home,
  Building2,
  BriefcaseBusiness,
  FolderOpen,
  Phone,
  Hotel,
  HardHat,
  Sprout,
  Car,
} from "lucide-react";

const services = [
  { title: "Construction", path: "/construction", icon: HardHat },
  { title: "Agriculture", path: "/agriculture", icon: Sprout },
  { title: "Hospitality Consultancy", path: "/hospitality", icon: Hotel },
  { title: "Car Sales", path: "/car-sales", icon: Car },
  { title: "Car Rentals", path: "/car-rentals", icon: BriefcaseBusiness },
];

const navigationLinks = [
  { title: "Home", path: "/", icon: Home, end: true },
  { title: "About Us", path: "/about", icon: Building2 },
  { title: "Projects", path: "/projects", icon: FolderOpen },
  { title: "Contact Us", path: "/contact", icon: Phone },
];

const MobileSidebar = ({ isOpen, onClose }) => {
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleNavigation = () => {
    onClose();
    setServicesOpen(false);
  };

  const navClass = ({ isActive }) =>
    `flex min-h-[60px] w-full items-center gap-4 rounded-xl px-5 py-5 transition-all duration-200 ${
      isActive
        ? "bg-[#EAF2F8] text-[#003B71]"
        : "text-slate-600 hover:bg-slate-50 hover:text-[#003B71]"
    }`;

  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* SIDEBAR */}
      <aside
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[88%] max-w-[400px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* HEADER */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-6 py-6 sm:px-8">
          <Link
            to="/"
            onClick={handleNavigation}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#003B71]">
              <span className="text-lg font-bold text-white">DK</span>
            </div>

            <div>
              <h2 className="text-base font-bold tracking-wide text-[#003B71]">
                DE KEVRA
              </h2>
              <p className="mt-1 text-[9px] font-medium tracking-[1.5px] text-slate-500">
                GLOBAL NIGERIA LIMITED
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition-colors hover:bg-[#EAF2F8] hover:text-[#003B71]"
          >
            <X size={21} />
          </button>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto px-6 py-10 sm:px-8">

          {/* SECTION HEADING */}
          <div className="mb-10 px-2">
            <p className="text-[11px] font-bold uppercase tracking-[1.8px] text-slate-400">
              Main Menu
            </p>
          </div>

          {/* NAVIGATION */}
          <nav className="flex flex-col gap-5">

            {/* HOME AND ABOUT */}
            {navigationLinks.slice(0, 2).map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={handleNavigation}
                  className={navClass}
                >
                  <Icon size={21} strokeWidth={1.8} />

                  <span className="text-sm font-semibold">
                    {item.title}
                  </span>
                </NavLink>
              );
            })}

            {/* SERVICES DROPDOWN */}
            <div className="w-full">
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className={`flex min-h-[60px] w-full items-center justify-between rounded-xl px-5 py-5 transition-all duration-200 ${
                  servicesOpen
                    ? "bg-[#F1F6FA] text-[#003B71]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#003B71]"
                }`}
              >
                <span className="flex items-center gap-4">
                  <BriefcaseBusiness size={21} strokeWidth={1.8} />

                  <span className="text-sm font-semibold">
                    Our Services
                  </span>
                </span>

                <ChevronDown
                  size={19}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* DROPDOWN ITEMS */}
              <div
                className={`grid transition-all duration-300 ${
                  servicesOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-7 mt-5 space-y-4 border-l-2 border-[#E3EDF5] py-3 pl-5">
                    {services.map((service) => {
                      const Icon = service.icon;

                      return (
                        <NavLink
                          key={service.path}
                          to={service.path}
                          onClick={handleNavigation}
                          className={({ isActive }) =>
                            `flex min-h-[52px] items-center gap-3 rounded-lg px-4 py-4 transition-all duration-200 ${
                              isActive
                                ? "bg-[#EAF2F8] text-[#003B71]"
                                : "text-slate-500 hover:bg-slate-50 hover:text-[#003B71]"
                            }`
                          }
                        >
                          <Icon size={18} strokeWidth={1.8} />

                          <span className="text-[13px] font-medium">
                            {service.title}
                          </span>
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* PROJECTS AND CONTACT */}
            {navigationLinks.slice(2).map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={handleNavigation}
                  className={navClass}
                >
                  <Icon size={21} strokeWidth={1.8} />

                  <span className="text-sm font-semibold">
                    {item.title}
                  </span>
                </NavLink>
              );
            })}
          </nav>

          {/* CONTACT CTA */}
          <div className="mt-16 mb-8 rounded-2xl border border-[#E5EDF4] bg-[#F4F8FB] p-6">

            <p className="text-[10px] font-bold uppercase tracking-[1.6px] text-[#003B71]/60">
              Let's Work Together
            </p>

            <h3 className="mt-4 text-lg font-bold leading-7 text-[#003B71]">
              Have a project in mind?
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Get in touch with our team to discuss your next project or enquiry.
            </p>

            <Link
              to="/contact"
              onClick={handleNavigation}
              className="mt-7 flex min-h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-[#003B71] px-5 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#082B49]"
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* FOOTER */}
        <div className="shrink-0 border-t border-slate-100 px-6 py-6 sm:px-8">
          <p className="text-center text-[11px] leading-6 text-slate-400">
            © {new Date().getFullYear()} DE KEVRA GLOBAL NIGERIA LIMITED.
            <br />
            All Rights Reserved.
          </p>
        </div>
      </aside>
    </>
  );
};

export default MobileSidebar;
