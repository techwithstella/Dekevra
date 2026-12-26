import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  ArrowUpRight,
  Mail,
  Building2,
} from "lucide-react";

import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaTiktok,
} from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Our Projects", path: "/projects" },
    { name: "Contact Us", path: "/contact" },
  ];

  const services = [
    "Hospitality Consultation",
    "Construction",
    "Agriculture",
    "Car Sales",
    "Car Rentals",
  ];

  const socialLinks = [
    {
      name: "Instagram",
      icon: FaInstagram,
      link: "https://www.instagram.com/kevraglobal/",
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      link: "https://www.tiktok.com/@kevraglobal",
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      link: "https://www.facebook.com/search/top?q=Kevra%20Global",
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      link: "https://wa.me/2348022927470",
    },
  ];

  return (
    <footer className="bg-[#003B70] text-white pt-14 pb-7">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">

          {/* Company Information */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-xl sm:text-2xl font-bold tracking-wide">
                DE KEVRA GLOBAL
              </h2>

              <p className="text-[10px] tracking-[2.5px] text-blue-200 mt-1">
                NIGERIA LIMITED
              </p>
            </Link>

            <p className="text-sm text-blue-100 leading-7 mt-5 max-w-xs">
              Delivering reliable solutions across hospitality,
              construction, agriculture and automobile services
              through professionalism and excellence.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#D6A84F] hover:text-[#003B70] hover:border-[#D6A84F] transition-all duration-300"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm text-white mt-6 hover:text-[#D6A84F] transition-colors"
            >
              Learn More
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-base mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-sm text-blue-100">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="hover:text-[#D6A84F] transition-colors w-fit"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-base mb-6">
              Our Services
            </h3>

            <div className="flex flex-col gap-4 text-sm text-blue-100">
              {services.map((service) => (
                <Link
                  key={service}
                  to="/services"
                  className="hover:text-[#D6A84F] transition-colors w-fit"
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-base mb-6">
              Get In Touch
            </h3>

            <div className="flex flex-col gap-5 text-sm text-blue-100">

              {/* Address */}
              <p className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="shrink-0 mt-0.5 text-[#D6A84F]"
                />
                <span>Nigeria</span>
              </p>

              {/* Phone */}
              <a
                href="tel:+2348067307975"
                className="flex items-start gap-3 hover:text-[#D6A84F] transition-colors"
              >
                <Phone
                  size={18}
                  className="shrink-0 mt-0.5 text-[#D6A84F]"
                />
                <span>0806 730 7975</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/2348022927470"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-[#D6A84F] transition-colors"
              >
                <FaWhatsapp
                  size={19}
                  className="shrink-0 mt-0.5 text-[#25D366]"
                />
                <span>0802 292 7470</span>
              </a>

              {/* Email */}
              <a
                href="mailto:kevranigerialimited@gmail.com"
                className="flex items-start gap-3 hover:text-[#D6A84F] transition-colors break-all"
              >
                <Mail
                  size={18}
                  className="shrink-0 mt-0.5 text-[#D6A84F]"
                />
                <span>kevranigerialimited@gmail.com</span>
              </a>

              {/* CAC Registration */}
              <div className="flex items-start gap-3">
                <Building2
                  size={18}
                  className="shrink-0 mt-0.5 text-[#D6A84F]"
                />
                <span>
                  CAC Registration No: RC9928761
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/15 mt-14 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} DE KEVRA GLOBAL NIGERIA LIMITED.
            All rights reserved.
          </p>

          <Link
            to="/contact"
            className="hover:text-[#D6A84F] transition-colors"
          >
            Contact Us
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
