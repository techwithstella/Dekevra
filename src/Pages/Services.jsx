import { Link } from "react-router-dom";
import {
  Hotel,
  Building2,
  HardHat,
  Sprout,
  CarFront,
  KeyRound,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import PageHeader from "../Components/PageHeader";

const services = [
  {
    icon: Hotel,
    number: "01",
    title: "Hospitality Consultancy",
    description:
      "Professional hospitality consultancy services designed to improve business operations, service delivery and guest experiences.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    link: "/services/hospitality-consultancy",
  },
  {
    icon: Building2,
    number: "02",
    title: "General Contracts",
    description:
      "We undertake general contracting services across different sectors, with a focus on quality execution, effective project coordination and dependable service delivery.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85",
    link: "/services/general-contracts",
    subServices: [
      {
        icon: HardHat,
        title: "Construction",
        description:
          "Building and construction services focused on quality workmanship and effective project execution.",
        link: "/services/general-contracts/construction",
      },
      {
        icon: Sprout,
        title: "Agriculture",
        description:
          "Agricultural services and opportunities focused on productivity and sustainable development.",
        link: "/services/general-contracts/agriculture",
      },
    ],
  },
  {
    icon: CarFront,
    number: "03",
    title: "Car Sales",
    description:
      "Vehicle sales services helping individuals and businesses explore suitable automobile options with a focus on reliability and customer satisfaction.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    link: "/services/car-sales",
  },
  {
    icon: KeyRound,
    number: "04",
    title: "Car Rentals",
    description:
      "Convenient vehicle rental solutions for individuals and businesses seeking flexible and dependable transportation options.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    link: "/services/car-rentals",
  },
];

const Services = () => {
  return (
    <>
      <PageHeader
        title="Our Services"
        description="Explore our range of business services and discover practical solutions designed to meet different industry needs."
      />

      {/* Introduction */}
      <section className="bg-[#EAF3FC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Do
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
              Diverse Services. One Commitment to Excellence.
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              At DE KEVRA GLOBAL NIGERIA LIMITED, we operate across
              hospitality consultancy, general contracts and automobile
              services. Our approach is built around professionalism,
              quality service delivery and lasting business relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Our Expertise
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-2">
                Explore Our Services
              </h2>
            </div>

            <p className="text-sm text-gray-500 max-w-sm leading-6">
              Four key service areas supported by our commitment to
              quality and dependable business solutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl hover:border-[#DCEBFA] transition-all duration-300"
                >
                  {/* Service Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-[#003B70]/50 to-transparent" />

                    <div className="absolute bottom-4 left-5 w-12 h-12 rounded-lg bg-white flex items-center justify-center text-[#003B70] shadow-md">
                      <Icon size={24} />
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="p-6 sm:p-7">
                    <span className="text-xs font-semibold tracking-wider text-[#0072CE]">
                      SERVICE {service.number}
                    </span>

                    <h3 className="text-xl font-bold text-[#003B70] mt-3">
                      {service.title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-7 mt-3">
                      {service.description}
                    </p>

                    {/* General Contracts Sub-services */}
                    {service.subServices && (
                      <div className="mt-6 space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                          Areas Under General Contracts
                        </p>

                        {service.subServices.map((subService) => {
                          const SubIcon = subService.icon;

                          return (
                            <Link
                              key={subService.title}
                              to={subService.link}
                              className="flex items-start gap-3 p-3 rounded-lg bg-[#EAF3FC] hover:bg-[#DCEBFA] transition-colors group/sub"
                            >
                              <SubIcon
                                size={19}
                                className="text-[#0072CE] shrink-0 mt-0.5"
                              />

                              <div className="flex-1">
                                <h4 className="text-sm font-semibold text-[#003B70]">
                                  {subService.title}
                                </h4>

                                <p className="text-xs text-gray-600 leading-5 mt-1">
                                  {subService.description}
                                </p>
                              </div>

                              <ArrowUpRight
                                size={16}
                                className="text-[#0072CE] shrink-0 group-hover/sub:translate-x-0.5 group-hover/sub:-translate-y-0.5 transition-transform"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    )}

                    <div className="border-t border-gray-100 mt-6 pt-5">
                      <Link
                        to={service.link}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B70] hover:text-[#0072CE] transition-colors"
                      >
                        Explore Service
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#EAF3FC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Why Choose Us
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
                A Business Partner You Can Rely On
              </h2>

              <p className="text-gray-600 leading-8 mt-5">
                We understand that every client has unique needs.
                That is why we approach every service with
                professionalism, attention to detail and a commitment
                to delivering dependable solutions.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-[#003B70] hover:text-[#0072CE] transition-colors"
              >
                Learn About Our Company
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="space-y-4">
              {[
                "Professional service delivery",
                "Commitment to quality and excellence",
                "Customer-focused approach",
                "Reliable communication",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 bg-white p-5 rounded-lg border border-[#DCEBFA]"
                >
                  <CheckCircle2
                    size={21}
                    className="text-[#0072CE] shrink-0"
                  />

                  <span className="text-[#003B70] font-medium text-sm sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="bg-[#003B70] rounded-2xl px-7 py-10 sm:px-12 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

            <div className="max-w-xl">
              <span className="text-[#D6A84F] text-sm font-semibold uppercase tracking-wider">
                Let's Work Together
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                Have a Project or Enquiry?
              </h2>

              <p className="text-blue-100 mt-3 leading-7">
                Get in touch with our team to discuss your needs
                and explore how we can work together.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#D6A84F] text-[#003B70] px-7 py-3.5 rounded-md font-semibold text-sm hover:bg-[#E5BE75] transition-colors shrink-0"
            >
              Contact Us
              <ArrowUpRight size={17} />
            </Link>

          </div>
        </div>
      </section>
    </>
  );
};

export default Services;