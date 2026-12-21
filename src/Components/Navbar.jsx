import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", end: true },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#003B70] border-b border-white/10 shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="shrink-0">
          <h1 className="font-display text-lg sm:text-2xl font-bold text-white tracking-wide">
            DE KEVRA GLOBAL
          </h1>

          <p className="text-[9px] sm:text-[10px] tracking-[2.5px] text-blue-200 mt-1">
            NIGERIA LIMITED
          </p>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors duration-200
                after:absolute after:left-0 after:-bottom-1 after:h-[2px]
                after:bg-[#D6A84F] after:transition-all after:duration-300
                ${
                  isActive
                    ? "text-white after:w-full"
                    : "text-blue-100 hover:text-white after:w-0 hover:after:w-full"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#D6A84F] text-[#003B70] px-5 py-3 rounded-md text-sm font-semibold hover:bg-[#E5BE75] transition-colors duration-300"
          >
            Get In Touch
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2 rounded-md hover:bg-white/10 transition"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden bg-[#003B70] border-t border-white/10 px-5 py-6">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center py-4 px-4 text-sm font-medium rounded-md transition-colors duration-200 ${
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

          <Link
            to="/contact"
            onClick={closeMenu}
            className="mt-6 flex items-center justify-center gap-2 bg-[#D6A84F] text-[#003B70] py-4 rounded-md text-sm font-semibold hover:bg-[#E5BE75] transition-colors"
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