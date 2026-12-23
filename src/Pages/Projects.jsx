import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Hotel,
  Building2,
  CarFront,
  KeyRound,
  HardHat,
  Sprout,
  CheckCircle2,
} from "lucide-react";

import PageHeader from "../Components/PageHeader";

const projects = [
  {
    title: "Hospitality Consultancy",
    category: "Hospitality",
    description:
      "Supporting hospitality businesses through professional consultancy, service improvement and operational guidance.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
    icon: Hotel,
    link: "/services/hospitality-consultancy",
  },
  {
    title: "General Contracts",
    category: "General Contracts",
    description:
      "Providing general contracting solutions across different sectors, with attention to quality, planning and effective project execution.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85",
    icon: Building2,
    link: "/services/general-contracts",
    subServices: [
      {
        name: "Construction",
        icon: HardHat,
        link: "/services/general-contracts/construction",
      },
      {
        name: "Agriculture",
        icon: Sprout,
        link: "/services/general-contracts/agriculture",
      },
    ],
  },
  {
    title: "Car Sales",
    category: "Automobile",
    description:
      "Connecting customers with vehicle options that meet their personal, transportation and business needs.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
    icon: CarFront,
    link: "/services/car-sales",
  },
  {
    title: "Car Rentals",
    category: "Automobile",
    description:
      "Offering convenient vehicle rental options for personal, business and transportation requirements.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
    icon: KeyRound,
    link: "/services/car-rentals",
  },
];

const approach = [
  {
    title: "Professionalism",
    description:
      "We approach every business opportunity with professionalism and respect for client requirements.",
  },
  {
    title: "Quality Focus",
    description:
      "We value quality, careful planning and attention to detail in the services we provide.",
  },
  {
    title: "Client Commitment",
    description:
      "We aim to understand each client's needs and maintain clear communication throughout the process.",
  },
];

const Projects = () => {
  return (
    <>
      <PageHeader
        title="Our Projects"
        description="Explore our areas of work and the professional approach we bring to different business opportunities."
      />

      {/* Introduction */}
      <section className="bg-[#EAF3FC] py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              Our Portfolio
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Our Work Across Different Industries
            </h2>

            <p className="text-gray-600 leading-7 mt-4">
              DE KEVRA GLOBAL NIGERIA LIMITED operates across hospitality
              consultancy, general contracts and automobile services. Our
              areas of work reflect our commitment to professionalism,
              quality and meeting client requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Areas of Work */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="mb-8">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Do
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-2">
              Our Areas of Work
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mt-3 max-w-2xl">
              Discover the key service areas through which we support
              individuals, businesses and organisations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.title}
                  className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden bg-[#DCEBFA]">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/900x600/EAF3FC/003B70?text=DE+KEVRA+GLOBAL";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-[#003B70]/50 to-transparent" />

                    <span className="absolute bottom-4 left-5 bg-white text-[#003B70] text-xs font-semibold px-3 py-2 rounded-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#0072CE] font-semibold tracking-wider">
                        AREA 0{index + 1}
                      </span>

                      <Icon size={21} className="text-[#0072CE]" />
                    </div>

                    <h3 className="text-lg font-bold text-[#003B70] mt-3">
                      {project.title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-7 mt-3">
                      {project.description}
                    </p>

                    {project.subServices && (
                      <div className="mt-5 pt-4 border-t border-gray-100">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          Areas Under General Contracts
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {project.subServices.map((service) => {
                            const SubIcon = service.icon;

                            return (
                              <Link
                                key={service.name}
                                to={service.link}
                                className="inline-flex items-center gap-2 bg-[#EAF3FC] text-[#003B70] text-xs font-medium px-3 py-2 rounded-md hover:bg-[#DCEBFA] transition-colors"
                              >
                                <SubIcon size={14} />
                                {service.name}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <Link
                      to={project.link}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B70] mt-5 hover:text-[#0072CE] transition-colors"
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

      {/* Our Approach */}
      <section className="bg-[#EAF3FC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mb-9">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              Our Commitment
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-2">
              The Approach Behind Our Work
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mt-3">
              We believe that successful business relationships are built
              on trust, clear communication and a commitment to quality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {approach.map((item) => (
              <article
                key={item.title}
                className="bg-white rounded-xl p-6 border border-[#DCEBFA]"
              >
                <CheckCircle2 size={25} className="text-[#0072CE]" />

                <h3 className="text-lg font-bold text-[#003B70] mt-4">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 leading-7 mt-3">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="bg-[#003B70] rounded-2xl px-7 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-center justify-between gap-7">
            <div className="max-w-xl">
              <span className="text-[#D6A84F] text-sm font-semibold uppercase tracking-wider">
                Let's Work Together
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                Have a Project in Mind?
              </h2>

              <p className="text-blue-100 mt-3 leading-7 text-sm sm:text-base">
                Tell us about your project or business requirements.
                We would be glad to discuss how we can help.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#D6A84F] text-[#003B70] px-7 py-3.5 rounded-md font-semibold text-sm hover:bg-[#E5BE75] transition-colors shrink-0"
            >
              Discuss Your Project
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;