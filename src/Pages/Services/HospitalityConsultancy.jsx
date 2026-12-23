import { Link } from "react-router-dom";
import {
  Hotel,
  ClipboardCheck,
  Users,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import PageHeader from "../../Components/PageHeader";

const HospitalityConsultancy = () => {
  const whatsappLink = `https://wa.me/2348022927470?text=${encodeURIComponent(
    "Hello DE KEVRA GLOBAL NIGERIA LIMITED, I would like to make an enquiry about your Hospitality Consultancy services."
  )}`;

  const services = [
    {
      icon: ClipboardCheck,
      title: "Operational Guidance",
      description:
        "Guidance on hospitality operations, service delivery and improving day-to-day business processes.",
    },
    {
      icon: Users,
      title: "Customer Experience",
      description:
        "Support with improving guest satisfaction, customer relations and overall service standards.",
    },
    {
      icon: TrendingUp,
      title: "Business Development",
      description:
        "Practical guidance to help hospitality businesses identify opportunities and improve performance.",
    },
    {
      icon: Hotel,
      title: "Hospitality Management",
      description:
        "Consultancy support for hospitality businesses seeking better organisation and management practices.",
    },
  ];

  const benefits = [
    "Practical business guidance",
    "Improved service delivery",
    "Better operational organisation",
    "Customer-focused solutions",
  ];

  return (
    <>
      <PageHeader
        title="Hospitality Consultancy"
        description="Professional consultancy support designed to help hospitality businesses improve operations, service delivery and customer experience."
      />

      {/* Introduction */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Our Expertise
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
                Supporting Better Hospitality Businesses
              </h2>

              <p className="text-gray-600 leading-7 mt-5">
                At DE KEVRA GLOBAL NIGERIA LIMITED, we provide hospitality
                consultancy support to businesses looking to strengthen
                their operations, improve customer experiences and deliver
                quality services.
              </p>

              <p className="text-gray-600 leading-7 mt-4">
                We focus on practical guidance and business-oriented
                solutions that help hospitality organisations improve
                their service standards and achieve their operational goals.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 bg-[#003B70] text-white px-6 py-3.5 rounded-md text-sm font-semibold hover:bg-[#0072CE] transition-colors"
              >
                Discuss Your Requirements
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85"
                alt="Modern hospitality facility"
                className="w-full h-80 sm:h-105 object-cover rounded-xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Areas of Consultancy */}
      <section className="bg-[#EAF3FC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="max-w-2xl mb-10">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Offer
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Our Consultancy Areas
            </h2>

            <p className="text-gray-600 leading-7 mt-3">
              We support hospitality businesses across important areas
              of business operations and service management.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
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

      {/* Why Choose Us */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Why Choose Us
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
                A Practical Approach to Hospitality Consultancy
              </h2>

              <p className="text-gray-600 leading-7 mt-4">
                We understand that effective hospitality management
                requires attention to operational efficiency, service
                quality and customer satisfaction.
              </p>

              <div className="space-y-4 mt-7">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-[#0072CE] shrink-0"
                    />

                    <span className="text-gray-700 text-sm">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#EAF3FC] rounded-xl p-7 sm:p-10">
              <Hotel size={38} className="text-[#003B70]" />

              <h3 className="text-xl sm:text-2xl font-bold text-[#003B70] mt-5">
                Let's Improve Your Hospitality Business
              </h3>

              <p className="text-gray-600 text-sm leading-7 mt-3">
                Whether you are establishing a hospitality business
                or looking to improve existing operations, we welcome
                the opportunity to discuss your requirements.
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

export default HospitalityConsultancy;