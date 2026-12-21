import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Quote,
  Star,
} from "lucide-react";

import PageHeader from "../Components/PageHeader";

const projects = [
  {
    title: "Hospitality & Hotel Services",
    category: "Hospitality",
    description:
      "Supporting hospitality businesses through professional consultation, service improvement and operational guidance.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Construction & Development",
    category: "Construction",
    description:
      "Delivering construction and development solutions with attention to planning, quality and project execution.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Agricultural Development",
    category: "Agriculture",
    description:
      "Contributing to agricultural opportunities through productive practices and sustainable development.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Automobile Sales",
    category: "Car Sales",
    description:
      "Connecting customers with vehicle options that meet their transportation and business needs.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Vehicle Rental Services",
    category: "Car Rentals",
    description:
      "Providing convenient vehicle rental options for personal, business and transportation requirements.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
  },
];

const testimonials = [
  {
    name: "Client Testimonial",
    role: "Hospitality Client",
    message:
      "The team demonstrated professionalism and a clear understanding of our requirements. Communication and service delivery were important parts of the experience.",
  },
  {
    name: "Client Testimonial",
    role: "Business Partner",
    message:
      "Working with the team was a positive experience. Their attention to detail and commitment to quality made the process easier.",
  },
  {
    name: "Client Testimonial",
    role: "Valued Customer",
    message:
      "I appreciated the team's approach, responsiveness and willingness to understand exactly what was needed.",
  },
];

const Projects = () => {
  return (
    <>
      <PageHeader
        title="Our Projects"
        description="Explore our areas of work and the professional approach we bring to every business opportunity."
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
              DE KEVRA GLOBAL NIGERIA LIMITED operates across multiple
              sectors, providing services designed around client
              requirements, professionalism and quality.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="mb-8">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              What We Do
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-2">
              Our Areas of Work
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                {/* Project Image */}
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

                  <div className="absolute inset-0 bg-gradient-to-t from-[#003B70]/50 to-transparent" />

                  <span className="absolute bottom-4 left-5 bg-white text-[#003B70] text-xs font-semibold px-3 py-2 rounded-md">
                    {project.category}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <span className="text-xs text-[#0072CE] font-semibold tracking-wider">
                    AREA 0{index + 1}
                  </span>

                  <h3 className="text-lg font-bold text-[#003B70] mt-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-7 mt-3">
                    {project.description}
                  </p>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B70] mt-5 hover:text-[#0072CE] transition-colors"
                  >
                    Make an Enquiry
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#EAF3FC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="max-w-2xl mb-9">
            <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
              Client Feedback
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-2">
              What Our Clients Say
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-7 mt-3">
              Building lasting relationships through professionalism,
              communication and dependable service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <article
                key={index}
                className="bg-white rounded-xl p-6 border border-[#DCEBFA] hover:shadow-md transition-shadow duration-300"
              >
                <Quote size={28} className="text-[#D6A84F]" />

                <div className="flex gap-1 mt-5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      className="fill-[#D6A84F] text-[#D6A84F]"
                    />
                  ))}
                </div>

                <p className="text-sm text-gray-600 leading-7 mt-4">
                  "{testimonial.message}"
                </p>

                <div className="border-t border-gray-100 mt-6 pt-5">
                  <h3 className="text-sm font-bold text-[#003B70]">
                    {testimonial.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {testimonial.role}
                  </p>

                  <span className="text-[10px] text-[#B07819] mt-2 inline-block">
                    SAMPLE CONTENT — REPLACE WITH REAL FEEDBACK
                  </span>
                </div>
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