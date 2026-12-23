import { Link } from "react-router-dom";
import {
  CarFront,
  Search,
  ClipboardCheck,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import PageHeader from "../../Components/PageHeader";

const CarSales = () => {
  const whatsappLink = `https://wa.me/2348022927470?text=${encodeURIComponent(
    "Hello DE KEVRA GLOBAL NIGERIA LIMITED, I would like to make an enquiry about your Car Sales services."
  )}`;

  const services = [
    {
      icon: Search,
      title: "Vehicle Selection",
      description:
        "Get assistance discussing vehicle options that align with your preferences, needs, and budget.",
    },
    {
      icon: CarFront,
      title: "Car Sales",
      description:
        "Make enquiries about available vehicle sales options and the requirements for purchasing.",
    },
    {
      icon: ClipboardCheck,
      title: "Purchase Assistance",
      description:
        "Receive guidance on the purchase process and the information needed to proceed with your enquiry.",
    },
    {
      icon: ShieldCheck,
      title: "Customer Support",
      description:
        "Get assistance and clear communication throughout your vehicle purchase enquiry.",
    },
  ];

  const benefits = [
    "Customer-focused service",
    "Clear communication throughout the enquiry process",
    "Guidance based on your vehicle requirements",
    "A straightforward enquiry process",
  ];

  return (
    <>
      <PageHeader
        title="Car Sales"
        description="Explore vehicle sales opportunities with a service focused on your needs, preferences, and requirements."
      />

      {/* Introduction */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="text-[#0072CE] font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
              Finding the Right Vehicle Starts with the Right Conversation
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              At DE KEVRA GLOBAL NIGERIA LIMITED, we provide a customer-focused
              approach to car sales. We understand that choosing a vehicle
              requires careful consideration, and we aim to make your enquiry
              process straightforward.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              Whether you have a particular vehicle in mind or need guidance
              exploring your options, our team is available to discuss your
              requirements and provide further information.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-7 bg-[#003B70] hover:bg-[#0072CE] text-white px-6 py-3 rounded-md font-semibold transition-colors"
            >
              Make an Enquiry
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
              alt="Modern vehicle"
              className="w-full h-80 sm:h-105 object-cover rounded-xl"
            />
            <div className="absolute -bottom-5 -left-3 sm:-left-5 bg-[#D6A84F] w-20 h-20 rounded-xl -z-10" />
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 sm:py-20 bg-[#EAF3FC]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-[#0072CE] font-semibold text-sm uppercase tracking-wider">
              What We Offer
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3">
              Our Car Sales Services
            </h2>

            <p className="text-gray-600 mt-4 leading-7">
              We focus on making vehicle enquiries and purchase discussions
              clear, convenient, and customer-oriented.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="bg-white p-7 rounded-xl border border-[#DCEBFA] hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#EAF3FC] flex items-center justify-center text-[#0072CE]">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold text-[#003B70] mt-5">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-7 mt-3">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#0072CE] font-semibold text-sm uppercase tracking-wider">
              Our Commitment
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3">
              A Customer-Focused Vehicle Purchase Experience
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              We believe that a good customer experience begins with
              understanding what the customer needs. Our approach prioritises
              communication, guidance, and helping customers make informed
              enquiries.
            </p>
          </div>

          <div className="space-y-5">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="text-[#D6A84F] mt-1 shrink-0"
                />
                <p className="text-gray-700 leading-7">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-[#003B70]">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Looking to Purchase a Vehicle?
          </h2>

          <p className="text-blue-100 leading-7 mt-4 max-w-2xl mx-auto">
            Tell us what you are looking for. Contact our team on WhatsApp to
            discuss your vehicle requirements and make an enquiry.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-7 bg-[#D6A84F] hover:bg-[#c5963e] text-[#003B70] px-7 py-3 rounded-md font-semibold transition-colors"
          >
            Contact Us on WhatsApp
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* Service Navigation */}
      <section className="py-8 bg-[#EAF3FC]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-wrap justify-between gap-4">
          <Link
            to="/services"
            className="text-[#003B70] font-semibold hover:text-[#0072CE] transition-colors"
          >
            ← Back to All Services
          </Link>

          <Link
            to="/services/car-rentals"
            className="inline-flex items-center gap-2 text-[#003B70] font-semibold hover:text-[#0072CE] transition-colors"
          >
            Explore Car Rentals
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default CarSales;