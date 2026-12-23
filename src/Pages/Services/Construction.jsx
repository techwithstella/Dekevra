import { Link } from "react-router-dom";
import {
  HardHat,
  Building2,
  ClipboardCheck,
  Ruler,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import PageHeader from "../../Components/PageHeader";

const Construction = () => {
  const whatsappLink = `https://wa.me/2348022927470?text=${encodeURIComponent(
    "Hello DE KEVRA GLOBAL NIGERIA LIMITED, I would like to make an enquiry about your Construction services."
  )}`;

  const serviceAreas = [
    {
      icon: Building2,
      title: "Building Projects",
      description:
        "Support for building-related projects, with attention to project requirements, quality and proper execution.",
    },
    {
      icon: ClipboardCheck,
      title: "Project Coordination",
      description:
        "Organised coordination and oversight to support the smooth progression of construction projects.",
    },
    {
      icon: Ruler,
      title: "Project Planning",
      description:
        "A structured approach to understanding project scope, requirements and execution considerations.",
    },
    {
      icon: HardHat,
      title: "General Construction",
      description:
        "Construction-related contract opportunities tailored to the needs and specifications of clients.",
    },
  ];

  const commitments = [
    "Attention to project requirements",
    "Focus on quality and professional standards",
    "Effective project coordination",
    "Clear communication throughout the process",
  ];

  return (
    <>
      <PageHeader
        title="Construction"
        breadcrumb="General Contracts"
        description="Construction-related contract services focused on quality, organisation and meeting project requirements."
      />

      {/* Introduction */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                General Contracts
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
                Construction Solutions Built Around Your Requirements
              </h2>

              <p className="text-gray-600 leading-7 mt-5">
                DE KEVRA GLOBAL NIGERIA LIMITED provides construction-related
                services as part of its General Contracts business category.
                We recognise the importance of proper planning, coordination
                and attention to detail in construction projects.
              </p>

              <p className="text-gray-600 leading-7 mt-4">
                Our approach focuses on understanding each client's
                requirements and supporting project delivery with
                professionalism and a commitment to quality.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 bg-[#003B70] text-white px-6 py-3.5 rounded-md text-sm font-semibold hover:bg-[#0072CE] transition-colors"
              >
                Discuss Your Project
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85"
                alt="Modern building construction project"
                className="w-full h-80 sm:h-105 object-cover rounded-xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Construction Areas */}
      <section className="bg-[#EAF3FC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="max-w-2xl mb-10">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Do
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Our Construction Areas
            </h2>

            <p className="text-gray-600 leading-7 mt-3">
              Our construction services cover different aspects of
              construction-related project requirements.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceAreas.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="bg-white rounded-xl p-6 border border-[#DCEBFA] hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#EAF3FC] flex items-center justify-center text-[#003B70]">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-lg font-bold text-[#003B70] mt-5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-6 mt-3">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Our Approach
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
                Focused on Quality and Professionalism
              </h2>

              <p className="text-gray-600 leading-7 mt-4">
                Every construction project has unique demands. We value
                proper communication, organised processes and an approach
                that considers the client's expectations.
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
              <HardHat size={38} className="text-[#003B70]" />

              <h3 className="text-xl sm:text-2xl font-bold text-[#003B70] mt-5">
                Have a Construction Project?
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Tell us about your construction project or contract
                requirements. Our team is available to discuss your enquiry.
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

      {/* Navigation */}
      <section className="bg-[#003B70] py-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link
            to="/services/general-contracts"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold hover:text-[#D6A84F] transition-colors"
          >
            <ArrowUpRight size={16} className="rotate-[-135deg]" />
            Back to General Contracts
          </Link>

          <Link
            to="/services/general-contracts/agriculture"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold hover:text-[#D6A84F] transition-colors"
          >
            Explore Agriculture
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Construction;