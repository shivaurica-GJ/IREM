export default function About() {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16 bg-amber-50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img
                src="/About.jpg"
                alt="Irem Destan at work"
                className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover rounded-lg shadow-xl"
              />
              {/* Decorative overlay */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-600 rounded-lg opacity-20 hidden sm:block"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-orange-400 rounded-lg opacity-30 hidden sm:block"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 mb-4 sm:mb-6 leading-tight">
              About Me
            </h2>

            <div className="space-y-4 sm:space-y-6 text-gray-700 text-base sm:text-lg leading-relaxed">
              <p>
                With over 15 years of experience in the art of tailoring, I,
                Irem Destan, have dedicated my life to creating exceptional
                garments that celebrate individual style and perfect fit.
              </p>
              <p>
                My journey began with a deep passion for fabrics and
                craftsmanship, leading me to specialize in custom tailoring,
                bridal couture, and precision alterations. Every stitch tells a
                story, and I take pride in bringing your vision to life.
              </p>
              <p>
                From elegant evening gowns to perfectly fitted suits, I work
                closely with each client to ensure every detail reflects their
                personality and meets their specific needs. Quality, precision,
                and client satisfaction are at the heart of everything I do.
              </p>
            </div>

            {/* Statistics */}
            <div className="mt-6 sm:mt-8">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-1">
                    15+
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 font-medium">
                    Years Experience
                  </div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-1">
                    500+
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 font-medium">
                    Happy Clients
                  </div>
                </div>
              </div>
            </div>

            {/* Expertise Tags */}
            <div className="mt-6 sm:mt-8">
              <h3 className="text-lg sm:text-xl font-semibold text-amber-900 mb-3 sm:mb-4">
                My Specializations
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {[
                  "Custom Tailoring",
                  "Bridal Couture",
                  "Alterations",
                  "Evening Wear",
                  "Formal Suits",
                  "Fashion Design",
                ].map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 sm:px-4 sm:py-2 bg-amber-100 text-amber-800 rounded-full text-xs sm:text-sm font-medium hover:bg-amber-200 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            {/* <div className="mt-6 sm:mt-8">
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Let's Work Together
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div> */}
          </div>
        </div>

        {/* Additional Info Section */}
        {/* <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-12 shadow-lg">
            <div className="text-center mb-8 sm:mb-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-amber-900 mb-3 sm:mb-4">
                Why Choose My Services?
              </h3>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Every garment is crafted with meticulous attention to detail and a commitment to excellence
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  title: "Perfect Fit Guarantee",
                  description: "Multiple fittings ensure your garment fits exactly as it should",
                  icon: "📏"
                },
                {
                  title: "Premium Materials",
                  description: "Only the finest fabrics and materials are used in every creation",
                  icon: "✨"
                },
                {
                  title: "Personalized Service",
                  description: "One-on-one consultations to bring your unique vision to life",
                  icon: "👗"
                }
              ].map((feature, index) => (
                <div
                  key={index}
                  className="text-center p-4 sm:p-6 hover:bg-amber-50 rounded-lg transition-colors duration-300"
                >
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{feature.icon}</div>
                  <h4 className="text-lg sm:text-xl font-semibold text-amber-900 mb-2 sm:mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
