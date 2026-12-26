import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Award,
  ArrowUpRight,
  CheckCircle2,
  Hotel,
  Building2,
  CarFront,
  KeyRound,
  HardHat,
  Sprout,
  Mail,
  BadgeCheck,
} from "lucide-react";

import PageHeader from "../Components/PageHeader";

const values = [
  "Integrity",
  "Professionalism",
  "Quality",
  "Customer Satisfaction",
];

const services = [
  {
    title: "Hospitality Consultancy",
    icon: Hotel,
  },
  {
    title: "General Contracts",
    icon: Building2,
    subServices: ["Construction", "Agriculture"],
  },
  {
    title: "Car Sales",
    icon: CarFront,
  },
  {
    title: "Car Rentals",
    icon: KeyRound,
  },
];

const About = () => {
  return (
    <>
      <PageHeader
        title="About Our Company"
        description="Discover who we are, what we stand for and the values that guide our business."
      />

      {/* Company Introduction */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="text-[#0072CE] text-sm font-semibold tracking-wider uppercase">
                Who We Are
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#003B70] mt-3 leading-tight">
                Building Trust Through Quality and Excellence
              </h2>

              <p className="text-gray-600 leading-7 mt-5">
                DE KEVRA GLOBAL NIGERIA LIMITED is a diversified
                business committed to providing professional services
                across hospitality consultancy, general contracts and
                automobile services.
              </p>

              <p className="text-gray-600 leading-7 mt-4">
                Through our different areas of business, we aim to
                understand client needs, deliver dependable solutions
                and build lasting business relationships founded on
                professionalism, integrity and quality.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 mt-6 text-[#003B70] font-semibold text-sm hover:text-[#0072CE] transition-colors"
              >
                Work With Us
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="bg-[#EAF3FC] rounded-2xl min-h-80 sm:min-h-90 flex items-center justify-center p-8 sm:p-12">
              <div className="text-center max-w-sm">
                <div className="w-16 h-16 bg-[#003B70] rounded-xl mx-auto flex items-center justify-center text-white">
                  <Award size={32} />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#003B70] mt-6">
                  Excellence in Every Detail
                </h3>

                <p className="text-gray-600 leading-7 mt-3">
                  We approach every business opportunity with
                  professionalism, responsibility and a commitment
                  to quality service delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Information */}
      <section className="bg-[#F8FAFC] py-12 sm:py-14 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              Official Details
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Company Information
            </h2>

            <p className="text-gray-600 leading-7 mt-3">
              Official registration and contact information for
              DE KEVRA GLOBAL NIGERIA LIMITED.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">

            {/* Registration Number */}
            <div className="bg-white border border-[#DCEBFA] rounded-xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 bg-[#EAF3FC] rounded-lg flex items-center justify-center text-[#003B70]">
                <BadgeCheck size={24} />
              </div>

              <div>
                <p className="text-sm text-gray-500 font-medium">
                  CAC Registration Number
                </p>

                <h3 className="text-lg font-bold text-[#003B70] mt-1">
                  RC9928761
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Corporate Affairs Commission
                </p>
              </div>
            </div>

            {/* Official Email */}
            <div className="bg-white border border-[#DCEBFA] rounded-xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 bg-[#EAF3FC] rounded-lg flex items-center justify-center text-[#003B70]">
                <Mail size={23} />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-gray-500 font-medium">
                  Official Company Email
                </p>

                <a
                  href="mailto:kevranigerialimited@gmail.com"
                  className="text-sm sm:text-base font-bold text-[#003B70] mt-1 inline-block hover:text-[#0072CE] transition-colors break-all"
                >
                  kevranigerialimited@gmail.com
                </a>

                <p className="text-xs text-gray-500 mt-1">
                  Contact our team for enquiries.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-[#EAF3FC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              Our Foundation
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              What Guides Us
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mt-3">
              Our mission and vision reflect the principles behind
              our business and the direction we strive towards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <article className="bg-white p-7 sm:p-9 rounded-xl border border-[#DCEBFA]">
              <div className="w-12 h-12 bg-[#EAF3FC] rounded-lg flex items-center justify-center text-[#003B70]">
                <Target size={25} />
              </div>

              <h3 className="text-xl font-bold text-[#003B70] mt-5">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                To provide dependable business solutions that meet
                client expectations, promote growth and create
                meaningful value through professionalism and
                quality service delivery.
              </p>
            </article>

            <article className="bg-white p-7 sm:p-9 rounded-xl border border-[#DCEBFA]">
              <div className="w-12 h-12 bg-[#EAF3FC] rounded-lg flex items-center justify-center text-[#003B70]">
                <Eye size={25} />
              </div>

              <h3 className="text-xl font-bold text-[#003B70] mt-5">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                To become a trusted and recognised business known
                for integrity, professionalism, innovation and
                consistent excellence across our areas of operation.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mb-9">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Do
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Our Areas of Business
            </h2>

            <p className="text-gray-600 leading-7 mt-3">
              Our business operates across four main service
              categories, with Construction and Agriculture
              under General Contracts.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="border border-gray-100 rounded-xl p-6 hover:border-[#DCEBFA] hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 bg-[#EAF3FC] rounded-lg flex items-center justify-center text-[#003B70]">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-base font-bold text-[#003B70] mt-4">
                    {service.title}
                  </h3>

                  {service.subServices && (
                    <div className="mt-3 space-y-2">
                      {service.subServices.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          {item === "Construction" ? (
                            <HardHat size={15} className="text-[#0072CE]" />
                          ) : (
                            <Sprout size={15} className="text-[#0072CE]" />
                          )}
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-[#003B70] hover:text-[#0072CE] transition-colors"
          >
            Explore All Services
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#EAF3FC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl mb-9">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Stand For
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3">
              Our Core Values
            </h2>

            <p className="text-gray-600 leading-7 mt-3">
              These values shape how we work, serve our clients
              and build business relationships.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-center gap-3 p-5 bg-white border border-[#DCEBFA] rounded-lg"
              >
                <CheckCircle2
                  className="text-[#0072CE] shrink-0"
                  size={21}
                />

                <span className="font-semibold text-[#003B70] text-sm">
                  {value}
                </span>
              </div>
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
                Let's Build Something Great Together
              </h2>

              <p className="text-blue-100 mt-3 leading-7 text-sm sm:text-base">
                Get in touch with our team to discuss your needs
                and explore how we can work together.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#003B70] px-7 py-3.5 rounded-md font-semibold text-sm hover:bg-[#EAF3FC] transition-colors shrink-0"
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

export default About;
