import React from "react";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-14">
      <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-300 pb-8">
        
        {/* Left */}
        <div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900">
            Karishma Rajpoot
          </h1>
        </div>

        {/* Right */}
        <div className="mt-5 md:mt-0">
          <p 
          className="text-xl md:text-2xl text-[#2563eb]  font-medium">
            Frontend Developer
          </p>
        </div>

      </div>
    </section>
  );
};

export default Hero;