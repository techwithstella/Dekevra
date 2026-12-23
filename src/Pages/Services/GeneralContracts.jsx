import { Link } from "react-router-dom";
import {
  Building2,
  HardHat,
  Sprout,
  ClipboardCheck,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import PageHeader from "../../Components/PageHeader";

const GeneralContracts = () => {
  const whatsappLink = `https://wa.me/2348022927470?text=${encodeURIComponent(
    "Hello DE KEVRA GLOBAL NIGERIA LIMITED, I would like to make an enquiry about your General Contracts services."
  )}`;

  const contractAreas = [
    {
      icon: HardHat,
      title: "Construction",
      description:
        "Construction-related services and project support focused on quality, proper coordination and reliable delivery.",
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85",
      link: "/services/general-contracts/construction",
    },
    {
      icon: Sprout,
      title: "Agriculture",
      description:
        "Agricultural business and project opportunities aimed at supporting productivity and sustainable development.",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
      link: "/services/general-contracts/agriculture",
    },
  ];

  const commitments = [
    "Professional approach to project requirements",
    "Attention to quality and standards",
    "Effective project coordination",
    "Commitment to client expectations",
  ];

  return (
    <>
      <PageHeader
        title="General Contracts"
        description="Delivering contract-based business solutions across construction, agriculture and related project opportunities."
      />

      {/* Introduction */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Our Business Solutions
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
                Reliable Solutions for Diverse Contract Needs
              </h2>

              <p className="text-gray-600 leading-7 mt-5">
                DE KEVRA GLOBAL NIGERIA LIMITED provides general
                contracting solutions across different business sectors.
                We approach each opportunity with attention to quality,
                organisation and the specific requirements of our clients.
              </p>

              <p className="text-gray-600 leading-7 mt-4">
                Our General Contracts category covers Construction
                and Agriculture, allowing us to serve a range of
                project and business needs.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 bg-[#003B70] text-white px-6 py-3.5 rounded-md text-sm font-semibold hover:bg-[#0072CE] transition-colors"
              >
                Discuss a Contract
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85"
                alt="Modern commercial building"
                className="w-full h-80 sm:h-105 object-cover rounded-xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Contract Categories */}
      <section className="bg-[#EAF3FC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="max-w-2xl mb-10">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              Our Areas of Operation
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Explore Our Contract Categories
            </h2>

            <p className="text-gray-600 leading-7 mt-3">
              Explore the two key areas under our General Contracts
              services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {contractAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="bg-white rounded-xl overflow-hidden border border-[#DCEBFA] group"
                >
                  <div className="overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="w-12 h-12 rounded-lg bg-[#EAF3FC] flex items-center justify-center text-[#003B70]">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-xl font-bold text-[#003B70] mt-5">
                      {area.title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-7 mt-3">
                      {area.description}
                    </p>

                    <Link
                      to={area.link}
                      className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#003B70] hover:text-[#0072CE] transition-colors"
                    >
                      Explore {area.title}
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Our Commitment */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Our Commitment
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
                A Professional Approach to Every Opportunity
              </h2>

              <p className="text-gray-600 leading-7 mt-4">
                We recognise that every contract comes with its own
                requirements. Our approach is centred on understanding
                client needs, maintaining quality and supporting effective
                project execution.
              </p>

              <div className="space-y-4 mt-7">
                {commitments.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-[#0072CE] shrink-0"
                    />

                    <span className="text-gray-700 text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#EAF3FC] rounded-xl p-7 sm:p-10">
              <div className="flex items-center gap-3">
                <Building2 size={30} className="text-[#003B70]" />
                <ShieldCheck size={27} className="text-[#0072CE]" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#003B70] mt-5">
                Have a Contract Opportunity?
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Contact our team to discuss your project requirements,
                contract opportunities or business proposals.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 bg-[#003B70] text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-[#0072CE] transition-colors"
              >
                Make An Enquiry
                <ArrowUpRight size={17} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="bg-[#003B70] py-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white text-sm">
            Explore our other business services.
          </p>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold hover:text-[#D6A84F] transition-colors"
          >
            View All Services
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default GeneralContracts;