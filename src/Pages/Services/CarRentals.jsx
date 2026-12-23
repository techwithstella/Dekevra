import { Link } from "react-router-dom";
import {
  CarFront,
  CalendarDays,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import PageHeader from "../../Components/PageHeader";

const CarRentals = () => {
  const whatsappLink = `https://wa.me/2348022927470?text=${encodeURIComponent(
    "Hello DE KEVRA GLOBAL NIGERIA LIMITED, I would like to make an enquiry about your Car Rental services."
  )}`;

  const rentalServices = [
    {
      icon: CarFront,
      title: "Vehicle Rental",
      description:
        "Make enquiries about vehicle rental options based on your transportation needs.",
    },
    {
      icon: CalendarDays,
      title: "Flexible Rental Periods",
      description:
        "Discuss your preferred rental dates and duration with our team.",
    },
    {
      icon: Clock,
      title: "Convenient Arrangements",
      description:
        "Get information about rental arrangements and the requirements for booking.",
    },
    {
      icon: MapPin,
      title: "Travel Requirements",
      description:
        "Share your intended journey and transportation requirements to help us understand your needs.",
    },
  ];

  const commitments = [
    "Clear communication about rental arrangements",
    "Attention to customer transportation needs",
    "Guidance through the enquiry process",
    "Professional customer support",
  ];

  return (
    <>
      <PageHeader
        title="Car Rentals"
        description="Convenient vehicle rental enquiries and transportation solutions tailored to your travel and mobility needs."
      />

      {/* Introduction */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="text-[#0072CE] font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
              Reliable Transportation Starts with the Right Choice
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              DE KEVRA GLOBAL NIGERIA LIMITED provides car rental services
              designed around customers' transportation requirements.
              Whether you need a vehicle for personal movement, business
              engagements, or other travel purposes, we are available to
              discuss your needs.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              Contact our team to discuss your preferred rental period,
              transportation needs, and other booking requirements.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-7 bg-[#003B70] hover:bg-[#0072CE] text-white px-6 py-3 rounded-md font-semibold transition-colors"
            >
              Make a Rental Enquiry
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=85"
              alt="Vehicle interior"
              className="w-full h-80 sm:h-105 object-cover rounded-xl"
            />

            <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-[#D6A84F] w-20 h-20 rounded-xl -z-10" />
          </div>
        </div>
      </section>

      {/* Rental Services */}
      <section className="py-16 sm:py-20 bg-[#EAF3FC]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-[#0072CE] font-semibold text-sm uppercase tracking-wider">
              What We Offer
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3">
              Our Car Rental Services
            </h2>

            <p className="text-gray-600 mt-4 leading-7">
              We focus on understanding your transportation needs and
              providing clear information about rental arrangements.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rentalServices.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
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

      {/* Our Commitment */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#0072CE] font-semibold text-sm uppercase tracking-wider">
              Our Commitment
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#003B70] mt-3">
              Making Your Rental Enquiry Straightforward
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              We understand that transportation needs differ from one
              customer to another. Our approach is centred on listening
              to your requirements, providing relevant information, and
              maintaining clear communication throughout the enquiry
              process.
            </p>
          </div>

          <div className="space-y-5">
            {commitments.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="text-[#D6A84F] mt-1 shrink-0"
                />

                <p className="text-gray-700 leading-7">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-[#003B70]">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Need a Vehicle for Your Next Trip?
          </h2>

          <p className="text-blue-100 leading-7 mt-4 max-w-2xl mx-auto">
            Tell us about your transportation needs, preferred rental
            period, and other requirements. Our team is ready to discuss
            your enquiry.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-7 bg-[#D6A84F] hover:bg-[#c5963e] text-[#003B70] px-7 py-3 rounded-md font-semibold transition-colors"
          >
            Contact Us on WhatsApp
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-8 bg-[#EAF3FC]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-wrap justify-between gap-4">
          <Link
            to="/services"
            className="text-[#003B70] font-semibold hover:text-[#0072CE] transition-colors"
          >
            ← Back to All Services
          </Link>

          <Link
            to="/services/car-sales"
            className="inline-flex items-center gap-2 text-[#003B70] font-semibold hover:text-[#0072CE] transition-colors"
          >
            Explore Car Sales
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default CarRentals;