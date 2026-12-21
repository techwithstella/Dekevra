import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowUpRight,
} from "lucide-react";

import PageHeader from "../Components/PageHeader";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello DE KEVRA GLOBAL NIGERIA LIMITED,

My name is ${formData.name}.

Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Enquiry:
${formData.message}
    `;

    const whatsappNumber = "2348022927470";

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  };

  const contactDetails = [
    {
      icon: MapPin,
      title: "Our Location",
      detail: "Nigeria",
    },
    {
      icon: Phone,
      title: "Phone Number",
      detail: "0806 730 7975",
      link: "tel:+2348067307975",
    },
    {
      icon: Mail,
      title: "WhatsApp Enquiries",
      detail: "0802 292 7470",
      link: "https://wa.me/2348022927470",
    },
    {
      icon: Clock,
      title: "Working Hours",
      detail: "Monday - Friday",
    },
  ];

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Get in touch with DE KEVRA GLOBAL NIGERIA LIMITED for enquiries, consultations and business opportunities."
      />

      <section className="bg-[#EAF3FC] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">

            {/* Contact Information */}
            <div className="lg:col-span-2">

              <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                Get In Touch
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#003B70] mt-3 leading-tight">
                Let's Start a Conversation
              </h2>

              <p className="text-gray-600 leading-7 mt-4 text-sm sm:text-base">
                Have a question or need more information about our
                services? Contact our team. We will be happy to
                discuss your requirements and assist you.
              </p>

              <div className="space-y-6 mt-9">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#003B70] shrink-0">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#003B70] text-sm">
                          {item.title}
                        </h3>

                        {item.link ? (
                          <a
                            href={item.link}
                            target={
                              item.link.startsWith("https") ? "_blank" : undefined
                            }
                            rel={
                              item.link.startsWith("https")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-sm text-gray-600 mt-1 inline-block hover:text-[#0072CE] transition-colors"
                          >
                            {item.detail}
                          </a>
                        ) : (
                          <p className="text-sm text-gray-600 mt-1">
                            {item.detail}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Media */}
              <div className="mt-9 pt-7 border-t border-[#DCEBFA]">
                <h3 className="text-sm font-semibold text-[#003B70] mb-3">
                  Connect With Us
                </h3>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.instagram.com/kevraglobal/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#003B70] hover:text-[#0072CE] transition-colors"
                  >
                    Instagram
                  </a>

                  <a
                    href="https://www.tiktok.com/@kevraglobal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#003B70] hover:text-[#0072CE] transition-colors"
                  >
                    TikTok
                  </a>

                  <a
                    href="https://www.facebook.com/search/top?q=Kevra%20Global"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#003B70] hover:text-[#0072CE] transition-colors"
                  >
                    Facebook
                  </a>
                </div>
              </div>

            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-[#DCEBFA] rounded-xl p-6 sm:p-9 shadow-sm">

                <div className="mb-7">
                  <span className="text-[#0072CE] text-sm font-semibold uppercase tracking-wider">
                    Send An Enquiry
                  </span>

                  <h3 className="text-2xl font-bold text-[#003B70] mt-2">
                    Send Us a Message
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Complete the form below and continue to WhatsApp
                    to send your enquiry.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Enter your phone number"
                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject
                      </label>

                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="Enter subject"
                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Message
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="Tell us how we can help..."
                      className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none resize-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#003B70] text-white px-7 py-3.5 rounded-md font-semibold text-sm hover:bg-[#0072CE] transition-colors"
                  >
                    Send Enquiry on WhatsApp
                    <Send size={16} />
                    <ArrowUpRight size={15} />
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;