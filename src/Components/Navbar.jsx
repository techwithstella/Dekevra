import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const serviceLinks = [
  {
    name: "Hospitality Consultancy",
    path: "/services/hospitality-consultancy",
  },
  {
    name: "General Contracts",
    path: "/services/general-contracts",
  },
  {
    name: "Construction",
    path: "/services/general-contracts/construction",
    subItem: true,
  },
  {
    name: "Agriculture",
    path: "/services/general-contracts/agriculture",
    subItem: true,
  },
  {
    name: "Car Sales",
    path: "/services/car-sales",
  },
  {
    name: "Car Rentals",
    path: "/services/car-rentals",
  },
];

const navLinks = [
  { name: "Home", path: "/", end: true },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
  };

  const navLinkStyle = ({ isActive }) =>
    `relative flex items-center py-2 text-sm font-medium transition-colors duration-200
    after:absolute after:left-0 after:right-0 after:-bottom-1
    after:h-[2px] after:bg-[#D6A84F]
    after:transition-transform after:duration-300
    after:origin-center ${
      isActive
        ? "text-white after:scale-x-100"
        : "text-blue-100 after:scale-x-0 hover:after:scale-x-100 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent p-0">
      <nav className="w-full min-h-21.5 bg-[#003B70] rounded-none shadow-lg flex items-center">

        {/* Logo Section */}
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="DE KEVRA GLOBAL NIGERIA LIMITED Home"
          className="relative flex items-center justify-center self-stretch w-47.5 sm:w-61.25 lg:w-71.25 shrink-0 bg-white overflow-hidden"
          style={{
            clipPath: "polygon(0 0, 88% 0, 100% 100%, 0 100%)",
            marginRight: "-25px",
          }}
        >
          <img
            src="/kevra-logo.png"
            alt="DE KEVRA GLOBAL NIGERIA LIMITED"
            className="w-27.5 h-20 sm:w-33.75 sm:h-20.5 object-contain scale-110"
          />

          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 w-0.5 h-12 bg-[#D6A84F]" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-10 px-4 xl:px-6">

          {navLinks.slice(0, 2).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={navLinkStyle}
            >
              {link.name}
            </NavLink>
          ))}

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="flex items-center gap-2 py-2 text-sm font-medium text-blue-100 hover:text-white transition-colors"
            >
              Services

              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-4 w-64">
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden">
                  {serviceLinks.map((service) => (
                    <NavLink
                      key={service.path}
                      to={service.path}
                      onClick={() => setServicesOpen(false)}
                      className={({ isActive }) =>
                        `block py-3 text-sm transition-colors ${
                          service.subItem
                            ? "pl-9 pr-5 text-gray-500"
                            : "px-5 font-semibold text-[#003B70]"
                        } ${
                          isActive
                            ? "bg-[#EAF3FC] text-[#0072CE]"
                            : "hover:bg-[#EAF3FC] hover:text-[#0072CE]"
                        }`
                      }
                    >
                      {service.subItem && (
                        <span className="mr-2 text-[#D6A84F]">—</span>
                      )}
                      {service.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navLinks.slice(2).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={navLinkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <div className="hidden lg:flex items-center pr-5 xl:pr-8 pl-4 border-l border-[#D6A84F]/70 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-linear-to-r from-[#D6A84F] to-[#F0C45F] text-[#003B70] px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap shadow-sm hover:shadow-md hover:brightness-105 transition-all duration-300"
          >
            Get In Touch
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden ml-auto mr-5 p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden w-full bg-[#003B70] border-t border-white/10 shadow-xl px-5 py-5">
          <div className="flex flex-col gap-1">

            {navLinks.slice(0, 2).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center py-3.5 px-4 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-white/10 text-white border-l-2 border-[#D6A84F]"
                      : "text-blue-100 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Services Dropdown */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileServicesOpen((prev) => !prev)
                }
                aria-expanded={mobileServicesOpen}
                className="w-full flex items-center justify-between py-3.5 px-4 text-sm font-medium text-blue-100 hover:bg-white/5 hover:text-white rounded-lg"
              >
                Services

                <ChevronDown
                  size={17}
                  className={`transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="ml-4 border-l border-white/20 pl-3 flex flex-col">
                  {serviceLinks.map((service) => (
                    <NavLink
                      key={service.path}
                      to={service.path}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `py-3 text-sm transition-colors ${
                          service.subItem
                            ? "pl-4 text-blue-200"
                            : "font-medium text-white"
                        } ${
                          isActive
                            ? "text-[#D6A84F]"
                            : "hover:text-[#D6A84F]"
                        }`
                      }
                    >
                      {service.subItem && (
                        <span className="mr-2">—</span>
                      )}
                      {service.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center py-3.5 px-4 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-white/10 text-white border-l-2 border-[#D6A84F]"
                      : "text-blue-100 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Mobile Contact Button */}
          <Link
            to="/contact"
            onClick={closeMenu}
            className="mt-5 flex items-center justify-center gap-2 bg-linear-to-r from-[#D6A84F] to-[#F0C45F] text-[#003B70] py-3.5 rounded-full text-sm font-bold hover:brightness-105 transition-all"
          >
            Get In Touch
            <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;