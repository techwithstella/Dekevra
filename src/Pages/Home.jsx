import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Hotel,
  Building2,
  HardHat,
  Sprout,
  CarFront,
  KeyRound,
  Target,
  Award,
  Users,
} from "lucide-react";

const services = [
  {
    icon: Hotel,
    title: "Hospitality Consultancy",
    description:
      "Professional hospitality consultancy designed to support service excellence, improve business operations and enhance guest experiences.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    link: "/services/hospitality-consultancy",
  },
  {
    icon: Building2,
    title: "General Contracts",
    description:
      "General contracting services covering construction and agriculture, with a focus on quality execution and dependable project delivery.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85",
    link: "/services/general-contracts",
    subServices: [
      {
        icon: HardHat,
        title: "Construction",
        link: "/services/general-contracts/construction",
      },
      {
        icon: Sprout,
        title: "Agriculture",
        link: "/services/general-contracts/agriculture",
      },
    ],
  },
  {
    icon: CarFront,
    title: "Car Sales",
    description:
      "Vehicle sales services designed to help individuals and businesses find suitable automobiles for their needs.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    link: "/services/car-sales",
  },
  {
    icon: KeyRound,
    title: "Car Rentals",
    description:
      "Convenient vehicle rental services for personal, business and travel requirements.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    link: "/services/car-rentals",
  },
];

const reasons = [
  "Commitment to quality and excellence",
  "Professional and dependable service delivery",
  "Customer-focused approach",
  "Attention to detail and client satisfaction",
];

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-[#003B70] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -right-32 -top-32 w-96 h-96 border border-white/10 rounded-full" />
          <div className="absolute -right-16 -top-16 w-64 h-64 border border-white/10 rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative">
          <div className="min-h-135 lg:min-h-155 flex items-center py-20">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-3 text-blue-100 text-xs sm:text-sm font-semibold tracking-widest uppercase">
                <span className="w-8 h-px bg-[#D6A84F]" />
                Welcome to DE KEVRA GLOBAL NIGERIA
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mt-7">
                Building Opportunities.
                <span className="text-blue-200">
                  {" "}Creating Lasting Value.
                </span>
              </h1>

              <p className="text-blue-100 text-base sm:text-lg leading-8 mt-7 max-w-2xl">
                From hospitality consultancy and general contracts
                to automobile services, we are committed to providing
                dependable solutions through professionalism,
                quality and excellence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#003B70] px-7 py-4 rounded-md text-sm font-semibold hover:bg-blue-50 transition"
                >
                  Explore Our Services
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-3 border border-white/50 text-white px-7 py-4 rounded-md text-sm font-semibold hover:bg-white hover:text-[#003B70] transition"
                >
                  Contact Us
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="bg-[#EAF3FC] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                <span className="w-7 h-px bg-[#D6A84F]" />
                About Our Company
              </span>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#003B70] leading-tight mt-4">
                Diverse Services. One Commitment to Excellence.
              </h2>

              <p className="text-gray-600 leading-8 mt-6">
                DE KEVRA GLOBAL NIGERIA LIMITED operates across
                hospitality consultancy, general contracts and
                automobile services. Our general contracts cover
                construction and agriculture, while our automobile
                services include car sales and rentals.
              </p>

              <p className="text-gray-600 leading-8 mt-4">
                Our focus is to understand our clients' needs and
                provide dependable services that create value and
                encourage lasting business relationships.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#003B70] font-semibold text-sm mt-8 hover:gap-4 transition-all"
              >
                Discover Our Company
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="bg-[#DCEBFA] rounded-2xl p-8 sm:p-12">
              <div className="grid grid-cols-2 gap-5">
                {[
                  {
                    icon: Target,
                    title: "Purpose",
                    description: "Working with clear goals and direction.",
                  },
                  {
                    icon: Award,
                    title: "Excellence",
                    description: "Maintaining high professional standards.",
                  },
                  {
                    icon: Users,
                    title: "Partnership",
                    description: "Building lasting business relationships.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Reliability",
                    description: "Delivering dependable solutions.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="bg-white rounded-xl p-6"
                    >
                      <Icon size={30} className="text-[#0072CE]" />

                      <h3 className="font-bold text-[#003B70] mt-5">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-500 leading-6 mt-2">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                <span className="w-7 h-px bg-[#D6A84F]" />
                What We Do
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3">
                Our Services
              </h2>

              <p className="text-gray-600 leading-7 mt-4">
                Explore our four main service categories, including
                hospitality consultancy, general contracts and
                automobile solutions.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[#003B70] font-semibold text-sm hover:gap-4 transition-all shrink-0"
            >
              View All Services
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group bg-white rounded-xl overflow-hidden border border-[#DCE8F4] hover:border-[#0072CE]/40 hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-[#003B70]/60 to-transparent" />

                    <div className="absolute bottom-4 left-5 w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#003B70] shadow-sm">
                      <Icon size={25} />
                    </div>
                  </div>

                  <div className="p-7">
                    <h3 className="text-xl font-bold text-[#003B70]">
                      {service.title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-7 mt-4">
                      {service.description}
                    </p>

                    {service.subServices && (
                      <div className="mt-5 space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                          Includes
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {service.subServices.map((subService) => {
                            const SubIcon = subService.icon;

                            return (
                              <Link
                                key={subService.title}
                                to={subService.link}
                                className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[#EAF3FC] text-[#003B70] text-xs font-medium hover:bg-[#DCEBFA] transition-colors"
                              >
                                <SubIcon size={15} />
                                {subService.title}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <Link
                      to={service.link}
                      className="inline-flex items-center gap-2 text-[#003B70] font-semibold text-sm mt-7 hover:gap-3 transition-all"
                    >
                      Learn More
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#EAF3FC] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div className="bg-[#003B70] rounded-2xl p-9 sm:p-12">
              <span className="text-blue-200 text-sm font-semibold uppercase tracking-wider">
                Our Commitment
              </span>

              <div className="w-12 h-1 bg-[#D6A84F] mt-4 rounded-full" />

              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-6 leading-tight">
                Excellence in Every Service We Provide.
              </h2>

              <p className="text-blue-100 leading-8 mt-6">
                We believe that trust is earned through consistency,
                professionalism and quality. These values guide our
                approach across every area of our business.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-white text-[#003B70] px-6 py-3.5 rounded-md text-sm font-semibold mt-8 hover:bg-blue-50 transition"
              >
                About Our Company
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                <span className="w-7 h-px bg-[#D6A84F]" />
                Why Work With Us
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
                A Business Partner You Can Trust
              </h2>

              <p className="text-gray-600 leading-8 mt-5">
                We understand that every client has unique
                expectations. That is why we focus on providing
                services that prioritise quality, reliability
                and customer satisfaction.
              </p>

              <div className="space-y-5 mt-9">
                {reasons.map((reason) => (
                  <div key={reason} className="flex items-center gap-4">
                    <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#0072CE] shrink-0">
                      <CheckCircle2 size={17} />
                    </div>

                    <p className="text-gray-700 font-medium text-sm sm:text-base">
                      {reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR AREAS OF BUSINESS */}
      <section className="bg-[#DCEBFA] py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              <span className="w-7 h-px bg-[#D6A84F]" />
              Our Areas of Business
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3">
              Multiple Industries. Shared Values.
            </h2>

            <p className="text-gray-600 mt-4 leading-7">
              Our business is built around four main service
              categories, with construction and agriculture
              operating under general contracts.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  to={service.link}
                  key={service.title}
                  className="group bg-white border border-white rounded-xl p-6 hover:border-[#0072CE]/40 hover:shadow-md transition-all"
                >
                  <Icon
                    size={28}
                    className="text-[#0072CE] group-hover:text-[#D6A84F] transition-colors"
                  />

                  <h3 className="font-bold text-[#003B70] mt-5 leading-snug">
                    {service.title}
                  </h3>

                  {service.subServices && (
                    <p className="text-xs text-gray-500 mt-2">
                      Construction & Agriculture
                    </p>
                  )}

                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0072CE] mt-5">
                    Explore
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[#003B70] font-semibold text-sm hover:gap-4 transition-all"
            >
              Explore Our Projects
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#EAF3FC] py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative bg-[#003B70] rounded-2xl px-7 py-14 sm:px-12 lg:px-16 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 border border-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />

            <div className="relative">
              <span className="text-blue-200 text-sm font-semibold uppercase tracking-wider">
                Let's Work Together
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 max-w-2xl mx-auto leading-tight">
                Have a Business Enquiry or Project in Mind?
              </h2>

              <p className="text-blue-100 leading-8 mt-5 max-w-xl mx-auto">
                Whether you need hospitality consultancy,
                general contracting or automobile services,
                we would be glad to hear from you.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#D6A84F] text-[#003B70] px-8 py-4 rounded-md text-sm font-semibold mt-9 hover:bg-[#E5BE75] transition"
              >
                Get In Touch
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;