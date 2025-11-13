import React from "react";
import { FaEnvelope, FaPhone, FaLocationDot, FaPaperPlane } from "react-icons/fa6";

export default function Contact() {
  return (
    <section className="min-h-screen w-full flex items-center justify-center px-6 py-20 bg-white">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-gray-600 leading-relaxed text-lg max-w-2xl mx-auto">
            Get in touch with us. We're here to help and answer any questions you might have.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 w-full">
          {/* Contact Info */}
          <div className="lg:w-2/5 space-y-6">
            <div className="flex items-center gap-4 p-6 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 bg-[#b1a693] rounded-full flex items-center justify-center flex-shrink-0">
                <FaEnvelope className="text-white text-xl" />
              </div>
              <div className="text-left">
                <p className="text-gray-500 text-sm">Email</p>
                <p className="font-semibold text-gray-900 text-lg">info@catblog.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 bg-[#b1a693] rounded-full flex items-center justify-center flex-shrink-0">
                <FaPhone className="text-white text-xl" />
              </div>
              <div className="text-left">
                <p className="text-gray-500 text-sm">Phone</p>
                <p className="font-semibold text-gray-900 text-lg">+20 100 123 4567</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 bg-[#b1a693] rounded-full flex items-center justify-center flex-shrink-0">
                <FaLocationDot className="text-white text-xl" />
              </div>
              <div className="text-left">
                <p className="text-gray-500 text-sm">Location</p>
                <p className="font-semibold text-gray-900 text-lg">Cairo, Egypt</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-3/5">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6 bg-gray-50 p-8 rounded-2xl border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:border-[#b1a693] focus:ring-2 focus:ring-[#b1a693]/20 transition-all duration-200 bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:border-[#b1a693] focus:ring-2 focus:ring-[#b1a693]/20 transition-all duration-200 bg-white"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:border-[#b1a693] focus:ring-2 focus:ring-[#b1a693]/20 transition-all duration-200 resize-none bg-white"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#b1a693] text-white font-medium rounded-xl hover:bg-[#9c8f7a] transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              >
                <FaPaperPlane className="text-lg" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}