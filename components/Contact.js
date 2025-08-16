"use client";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  Instagram,
  Mail,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      serviceType: "",
      message: "",
    });
  };

  if (isSubmitted) {
    return (
      <section
        id="contact"
        className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16 bg-orange-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <CheckCircle
              size={48}
              className="mx-auto text-green-600 mb-4 sm:mb-6 sm:w-16 sm:h-16"
            />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-900 mb-3 sm:mb-4">
              Thank You!
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              Your message has been sent successfully. I'll get back to you
              within 24 hours.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-3 sm:px-8 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16 bg-orange-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 mb-3 sm:mb-4">
            Contact & Booking
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Ready to create your perfect garment? Get in touch to schedule a
            consultation or discuss your tailoring needs.
          </p>
        </div>

        {/* Two-column layout: Left = Form + Business Hours, Right = Get in Touch + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT COLUMN */}
          <div className="space-y-6 lg:space-y-8">
            {/* Contact Form */}
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-amber-900 mb-4 sm:mb-6">
                Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="serviceType"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Service Type *
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      required
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm sm:text-base"
                    >
                      <option value="">Select a service</option>
                      <option value="custom-tailoring">Custom Tailoring</option>
                      <option value="alterations">Alterations & Repairs</option>
                      <option value="bridal-wear">Bridal & Event Wear</option>
                      <option value="fabric-consultation">
                        Fabric Consultation
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm sm:text-base resize-none"
                    placeholder="Please describe your requirements, preferred timeline, and any specific details..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 sm:px-8 sm:py-4 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:transform-none text-sm sm:text-base"
                >
                  {isSubmitting ? (
                    <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Business Hours - Now responsive */}
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold text-amber-900 mb-3 sm:mb-4 flex items-center">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                Business Hours
              </h3>
              <div className="space-y-2 text-sm sm:text-base text-gray-600">
                <div className="flex justify-between items-center py-1">
                  <span className="font-medium">Monday - Friday</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="font-medium">Saturday</span>
                  <span>10:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="font-medium">Sunday</span>
                  <span className="text-red-600 font-medium">Closed</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-amber-50 rounded-lg border-l-4 border-amber-600">
                <p className="text-xs sm:text-sm text-amber-800">
                  <strong>Note:</strong> Evening appointments available by
                  request. Contact me to schedule outside regular hours.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6 lg:space-y-8">
            {/* Get in Touch */}
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-amber-900 mb-4 sm:mb-6">
                Get in Touch
              </h3>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 mr-3 sm:mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">
                      Phone
                    </div>
                    <a
                      href="tel:+15551234567"
                      className="text-gray-600 hover:text-amber-600 transition-colors text-sm sm:text-base"
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 mr-3 sm:mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">
                      Email
                    </div>
                    <a
                      href="mailto:contact@iremdestan.com"
                      className="text-gray-600 hover:text-amber-600 transition-colors text-sm sm:text-base break-all"
                    >
                      contact@iremdestan.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 mr-3 sm:mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">
                      WhatsApp
                    </div>
                    <a
                      href="https://wa.me/15551234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-600 hover:text-amber-700 transition-colors text-sm sm:text-base"
                    >
                      Chat with me instantly
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 mr-3 sm:mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">
                      Instagram
                    </div>
                    <a
                      href="https://instagram.com/iremdestan_tailoring"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-600 hover:text-amber-700 transition-colors text-sm sm:text-base"
                    >
                      @iremdestan_tailoring
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 mr-3 sm:mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">
                      Studio Address
                    </div>
                    <div className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      123 Fashion Street
                      <br />
                      Tailoring District
                      <br />
                      New York, NY 10001
                    </div>
                    <a
                      href="https://maps.google.com/?q=123+Fashion+Street,+New+York,+NY+10001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-600 hover:text-amber-700 transition-colors text-sm inline-block mt-1"
                    >
                      Get directions →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold text-amber-900 mb-3 sm:mb-4">
                Visit My Studio
              </h3>
              <div className="w-full h-48 sm:h-56 lg:h-64 bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d-74.0059728!3d40.7589396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598f988156a9%3A0xd54629bdf9d61d68!2sFashion%20District%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Studio Location Map"
                ></iframe>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mt-3">
                Located in the heart of the Fashion District. Street parking and
                nearby subway access available.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Contact Cards - Mobile Only */}
        <div className="mt-8 lg:hidden">
          <h3 className="text-lg font-bold text-amber-900 mb-4 text-center">
            Quick Contact
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href="tel:+15551234567"
              className="flex items-center justify-center p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <Phone className="w-5 h-5 text-amber-600 mr-2" />
              <span className="text-sm font-medium text-gray-900">
                Call Now
              </span>
            </a>
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <MessageCircle className="w-5 h-5 text-amber-600 mr-2" />
              <span className="text-sm font-medium text-gray-900">
                WhatsApp
              </span>
            </a>
            <a
              href="mailto:contact@iremdestan.com"
              className="flex items-center justify-center p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <Mail className="w-5 h-5 text-amber-600 mr-2" />
              <span className="text-sm font-medium text-gray-900">Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
