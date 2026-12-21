import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Award,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import PageHeader from "../Components/PageHeader";

const About = () => {
  return (
    <>
      <PageHeader
        title="About Our Company"
        description="Get to know our company, our values, and the commitment that drives everything we do."
      />

      {/* Introduction */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            <div>
              <span className="text-brand-700 text-sm font-semibold tracking-wider uppercase">
                Who We Are
              </span>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-900 mt-4 leading-tight">
                Building Trust Through Quality and Excellence
              </h2>

              <p className="text-gray-600 leading-8 mt-6">
                Stella Business is committed to delivering reliable
                solutions, building meaningful relationships, and
                creating lasting value through professionalism and
                dedication.
              </p>

              <p className="text-gray-600 leading-8 mt-4">
                We believe that every successful business relationship
                begins with trust, clear communication, and a strong
                commitment to delivering quality results.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 mt-8 text-brand-900 font-semibold text-sm hover:gap-4 transition-all"
              >
                Work With Us
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="bg-brand-50 rounded-2xl min-h-[350px] lg:min-h-[430px] flex items-center justify-center p-10">

              <div className="text-center max-w-sm">

                <div className="w-20 h-20 bg-brand-900 rounded-2xl mx-auto flex items-center justify-center text-white">
                  <Award size={38} />
                </div>

                <h3 className="text-2xl font-bold text-brand-900 mt-7">
                  Excellence in Every Detail
                </h3>

                <p className="text-gray-600 leading-7 mt-4">
                  We approach every opportunity with professionalism,
                  responsibility, and a commitment to quality.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 py-20">

        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14">

            <span className="text-brand-700 text-sm font-semibold uppercase tracking-wider">
              Our Foundation
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mt-3">
              What Guides Us
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-9 sm:p-11 rounded-xl border border-gray-100">

              <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-900">
                <Target size={27} />
              </div>

              <h3 className="text-xl font-bold text-brand-900 mt-7">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8 mt-4">
                To provide dependable solutions that meet client
                expectations, promote growth, and create meaningful
                value through quality service delivery.
              </p>

            </div>

            <div className="bg-white p-9 sm:p-11 rounded-xl border border-gray-100">

              <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-900">
                <Eye size={27} />
              </div>

              <h3 className="text-xl font-bold text-brand-900 mt-7">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-8 mt-4">
                To become a trusted and recognised business known
                for professionalism, innovation, integrity, and
                consistent excellence.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Core Values */}
      <section className="py-20">

        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="max-w-2xl mb-12">

            <span className="text-brand-700 text-sm font-semibold uppercase tracking-wider">
              What We Stand For
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mt-3">
              Our Core Values
            </h2>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {[
              "Integrity",
              "Professionalism",
              "Quality",
              "Customer Satisfaction",
            ].map((value) => (

              <div
                key={value}
                className="flex items-center gap-3 p-5 border border-gray-100 rounded-lg"
              >
                <CheckCircle2 className="text-brand-700 shrink-0" size={21} />

                <span className="font-semibold text-brand-900">
                  {value}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-brand-900 py-16">

        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Let's Build Something Great Together
            </h2>

            <p className="text-blue-100 mt-3 leading-7">A
              Get in touch with our team to discuss your next project.
            </p>
          </div>

          <Link
            to="/contact"
            className="bg-white text-brand-900 px-7 py-3.5 rounded-md font-semibold text-sm hover:bg-brand-50 transition shrink-0"
          >
            Contact Us
          </Link>

        </div>

      </section>
    </>
  );
};

export default About;