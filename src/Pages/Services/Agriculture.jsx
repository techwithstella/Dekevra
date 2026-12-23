import { Link } from "react-router-dom";
import {
  Sprout,
  Tractor,
  Wheat,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import PageHeader from "../../Components/PageHeader";

const Agriculture = () => {
  const whatsappLink = `https://wa.me/2348022927470?text=${encodeURIComponent(
    "Hello DE KEVRA GLOBAL NIGERIA LIMITED, I would like to make an enquiry about your Agriculture services."
  )}`;

  const serviceAreas = [
    {
      icon: Sprout,
      title: "Agricultural Development",
      description:
        "Agricultural business and development opportunities focused on productivity and sustainable growth.",
    },
    {
      icon: Tractor,
      title: "Agricultural Projects",
      description:
        "Support for agricultural project opportunities based on client requirements and project objectives.",
    },
    {
      icon: Wheat,
      title: "Agribusiness",
      description:
        "Business opportunities across agricultural activities, production and related commercial operations.",
    },
    {
      icon: TrendingUp,
      title: "Agricultural Growth",
      description:
        "A business-focused approach to identifying opportunities and supporting growth within the agricultural sector.",
    },
  ];

  const commitments = [
    "Understanding agricultural project requirements",
    "Focus on productivity and quality",
    "Professional project coordination",
    "Attention to sustainable business opportunities",
  ];

  return (
    <>
      <PageHeader
        title="Agriculture"
        breadcrumb="General Contracts"
        description="Agricultural business and contract opportunities focused on productivity, development and sustainable growth."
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
                Supporting Agricultural Business and Development
              </h2>

              <p className="text-gray-600 leading-7 mt-5">
                DE KEVRA GLOBAL NIGERIA LIMITED recognises the importance
                of agriculture in economic development and business growth.
                Our agricultural services form part of our General Contracts
                business category.
              </p>

              <p className="text-gray-600 leading-7 mt-4">
                We welcome agricultural project enquiries and business
                opportunities, with an approach centred on understanding
                requirements, productivity and long-term value.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 bg-[#003B70] text-white px-6 py-3.5 rounded-md text-sm font-semibold hover:bg-[#0072CE] transition-colors"
              >
                Discuss an Agricultural Project
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85"
                alt="Green agricultural farmland"
                className="w-full h-80 sm:h-105 object-cover rounded-xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Agriculture Areas */}
      <section className="bg-[#EAF3FC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="max-w-2xl mb-10">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Do
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Our Agricultural Areas
            </h2>

            <p className="text-gray-600 leading-7 mt-3">
              Explore our agricultural business areas and opportunities.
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
                Focused on Agricultural Opportunities
              </h2>

              <p className="text-gray-600 leading-7 mt-4">
                We understand that agricultural projects require careful
                consideration of their objectives, resources and operating
                requirements. We approach each enquiry with professionalism
                and attention to the needs of the project.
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
              <Sprout size={38} className="text-[#003B70]" />

              <h3 className="text-xl sm:text-2xl font-bold text-[#003B70] mt-5">
                Have an Agricultural Project?
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Whether you have an agricultural project proposal or a
                business opportunity to discuss, contact our team.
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
            to="/services/general-contracts/construction"
            className="inline-flex items-center gap-2 text-white text-sm font-semibold hover:text-[#D6A84F] transition-colors"
          >
            Explore Construction
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Agriculture;