"use client";
import { ArrowDown } from "lucide-react";
import { useCallback } from "react";

export default function Hero() {
  const scrollToAbout = useCallback(() => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section
      className="
        relative
        min-h-[100dvh] sm:min-h-screen
        flex items-center justify-center
        overflow-hidden
      "
    >
      {/* Background image */}
      <div
        className="
          absolute inset-0
          bg-cover bg-center bg-no-repeat
          [transform:translateZ(0)]
        "
        style={{ backgroundImage: "url(/Hero.png)" }}
        aria-hidden="true"
      >
        {/* Optional overlay for contrast on all screens */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/30" />
      </div>

      {/* Content */}
      {/* <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 motion-safe:animate-fade-in">
          Crafting Excellence
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-8 opacity-90">
          Master Stitching Specialist • Custom Tailoring • Bridal Couture
        </p>
        <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <button
            onClick={scrollToAbout}
            className="
              w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4
              bg-amber-600 hover:bg-amber-700 text-white
              font-semibold rounded-lg
              transition-all duration-300
              motion-safe:hover:scale-105
            "
          >
            Discover My Work
          </button>
          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="
              w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4
              border-2 border-white text-white
              hover:bg-white hover:text-gray-900
              font-semibold rounded-lg
              transition-all duration-300
            "
          >
            Book Consultation
          </button>
        </div>
      </div> */}

      {/* Scroll cue button */}
      <button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        className="
          absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2
          z-10
          rounded-full
          p-2 sm:p-3
          bg-white/80 hover:bg-white
          shadow-md
          backdrop-blur
          transition
          motion-safe:animate-bounce
          text-gray-900
        "
      >
        <ArrowDown size={28} />
      </button>
    </section>
  );
}
