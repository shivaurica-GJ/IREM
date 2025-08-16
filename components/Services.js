import { Scissors, Shirt, Crown, Palette } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Shirt className="w-10 h-10 sm:w-12 sm:h-12" />,
      title: "Custom Tailoring",
      description:
        "Bespoke suits, dresses, ethnic wear, and uniforms tailored to your exact measurements and style preferences.",
      features: [
        "Perfect Fit Guarantee",
        "Premium Fabrics",
        "Personal Styling",
      ],
    },
    {
      icon: <Scissors className="w-10 h-10 sm:w-12 sm:h-12" />,
      title: "Alterations & Repairs",
      description:
        "Professional alterations and expert repairs to extend the life of your favorite garments.",
      features: ["Hemming & Sizing", "Zipper Repairs", "Damage Restoration"],
    },
    {
      icon: <Crown className="w-10 h-10 sm:w-12 sm:h-12" />,
      title: "Bridal & Event Wear",
      description:
        "Stunning bridal gowns and special occasion wear designed to make your moments unforgettable.",
      features: ["Bridal Consultations", "Custom Designs", "Multiple Fittings"],
    },
    {
      icon: <Palette className="w-10 h-10 sm:w-12 sm:h-12" />,
      title: "Fabric Consultation",
      description:
        "Expert guidance on fabric selection, care instructions, and styling to achieve your desired look.",
      features: ["Fabric Selection", "Care Instructions", "Style Guidance"],
    },
  ];

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 mb-3 sm:mb-4">
            My Services
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            From custom tailoring to expert alterations, I offer comprehensive
            stitching services to meet all your garment needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Icon */}
              <div className="text-amber-600 mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-amber-900 mb-3 sm:mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, fIndex) => (
                  <li
                    key={fIndex}
                    className="flex items-center text-xs sm:text-sm text-gray-700"
                  >
                    <div className="w-2 h-2 bg-amber-600 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Optional CTA Button for mobile */}
              <div className="mt-4 sm:mt-6 block sm:hidden">
                <button className="w-full bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-300">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        {/* <div className="text-center mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 sm:p-8 lg:p-12">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-amber-900 mb-3 sm:mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Contact me today to discuss your project and schedule a
              consultation. Let's create something beautiful together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
                Schedule Consultation
              </button>
              <button className="w-full sm:w-auto border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300">
                View Portfolio
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
